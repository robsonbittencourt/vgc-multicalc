import { addFeedbackImage, FeedbackImage, FeedbackImageError, feedbackImageErrorMessage, prepareFeedbackImage, scaledSize } from "@app/services/feedback-image"

function image(bytes: number, id = "a"): FeedbackImage {
  return { id, base64: "", bytes, previewUrl: "" }
}

function fakeContext() {
  return { fillStyle: "", fillRect: vi.fn(), drawImage: vi.fn() }
}

describe("scaledSize", () => {
  it("should keep an image that already fits", () => {
    expect(scaledSize(1280, 720)).toEqual({ width: 1280, height: 720 })
  })

  it("should shrink the longer side of a landscape image to 1600", () => {
    expect(scaledSize(2560, 1440)).toEqual({ width: 1600, height: 900 })
  })

  it("should shrink the longer side of a portrait image to 1600", () => {
    expect(scaledSize(1179, 2556)).toEqual({ width: 738, height: 1600 })
  })
})

describe("prepareFeedbackImage", () => {
  const jpegBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10])
  const bitmap = { width: 3200, height: 1800, close: vi.fn() }

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("should draw the image over white at the reduced size and encode it as JPEG", async () => {
    const context = fakeContext()
    const canvas = { width: 0, height: 0, getContext: vi.fn(() => context), toBlob: vi.fn((done: (blob: Blob) => void) => done(new Blob([jpegBytes], { type: "image/jpeg" }))) }
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => bitmap)
    )
    vi.spyOn(document, "createElement").mockReturnValue(canvas as unknown as HTMLElement)

    const prepared = await prepareFeedbackImage(new File(["png"], "screen.png", { type: "image/png" }))

    expect(prepared.base64).toBe("/9j/4AAQ")
    expect(prepared.bytes).toBe(6)
    expect(prepared.previewUrl).toBe("data:image/jpeg;base64,/9j/4AAQ")
    expect(prepared.id).toMatch(/^[0-9a-f-]{36}$/)
    expect([canvas.width, canvas.height]).toEqual([1600, 900])
    expect(context.fillStyle).toBe("#ffffff")
    expect(context.fillRect).toHaveBeenCalledWith(0, 0, 1600, 900)
    expect(context.drawImage).toHaveBeenCalledWith(bitmap, 0, 0, 1600, 900)
    expect(bitmap.close).toHaveBeenCalled()
    expect(canvas.toBlob).toHaveBeenCalledWith(expect.any(Function), "image/jpeg", 0.85)
  })

  it("should refuse a file that is not an image", async () => {
    await expect(prepareFeedbackImage(new File(["%PDF"], "notes.pdf", { type: "application/pdf" }))).rejects.toThrow(new FeedbackImageError("Only images can be attached."))
  })

  it("should refuse an image the browser cannot decode", async () => {
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => {
        throw new DOMException("broken")
      })
    )

    await expect(prepareFeedbackImage(new File(["x"], "broken.png", { type: "image/png" }))).rejects.toThrow(new FeedbackImageError("This image could not be read."))
  })

  it("should refuse when the canvas has no 2D context", async () => {
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => bitmap)
    )
    vi.spyOn(document, "createElement").mockReturnValue({ getContext: () => null } as unknown as HTMLElement)

    await expect(prepareFeedbackImage(new File(["x"], "screen.png", { type: "image/png" }))).rejects.toThrow(new FeedbackImageError("This image could not be read."))
  })

  it("should refuse when the canvas cannot encode the image", async () => {
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => bitmap)
    )
    vi.spyOn(document, "createElement").mockReturnValue({ getContext: () => fakeContext(), toBlob: (done: (blob: Blob | null) => void) => done(null) } as unknown as HTMLElement)

    await expect(prepareFeedbackImage(new File(["x"], "screen.png", { type: "image/png" }))).rejects.toThrow(new FeedbackImageError("This image could not be read."))
  })
})

describe("addFeedbackImage", () => {
  it("should append the image", () => {
    const images = [image(700000, "a")]

    expect(addFeedbackImage(images, image(400000, "b")).map(current => current.id)).toEqual(["a", "b"])
  })

  it("should accept images that reach exactly 2 MB", () => {
    expect(addFeedbackImage([image(1048576, "a")], image(1048576, "b"))).toHaveLength(2)
  })

  it("should refuse a fourth image", () => {
    expect(() => addFeedbackImage([image(1, "a"), image(1, "b"), image(1, "c")], image(1, "d"))).toThrow(new FeedbackImageError("Up to 3 images."))
  })

  it("should refuse an image that goes over 2 MB in total", () => {
    expect(() => addFeedbackImage([image(1048576, "a")], image(1048577, "b"))).toThrow(new FeedbackImageError("The images are too large. Remove one and try again."))
  })
})

describe("feedbackImageErrorMessage", () => {
  it("should show the message of an image error", () => {
    expect(feedbackImageErrorMessage(new FeedbackImageError("Up to 3 images."))).toBe("Up to 3 images.")
  })

  it("should show a generic message for anything else", () => {
    expect(feedbackImageErrorMessage(new Error("boom"))).toBe("This image could not be read.")
  })
})
