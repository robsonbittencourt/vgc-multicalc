import { uuid } from "@multicalc/utils"

export const MAX_FEEDBACK_IMAGES = 3
export const MAX_FEEDBACK_IMAGES_BYTES = 2097152
export const MAX_IMAGE_SIDE = 1600

const JPEG_QUALITY = 0.85
const JPEG_TYPE = "image/jpeg"
const BACKGROUND = "#ffffff"
const BASE64_CHUNK = 32768

export interface FeedbackImage {
  id: string
  base64: string
  bytes: number
  previewUrl: string
}

export class FeedbackImageError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "FeedbackImageError"
  }
}

export function scaledSize(width: number, height: number): { width: number; height: number } {
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(width, height))

  return { width: Math.round(width * scale), height: Math.round(height * scale) }
}

export async function prepareFeedbackImage(file: File): Promise<FeedbackImage> {
  if (!file.type.startsWith("image/")) throw new FeedbackImageError("Only images can be attached.")

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new FeedbackImageError("This image could not be read.")
  })
  const blob = await drawAsJpeg(bitmap)

  if (!blob) throw new FeedbackImageError("This image could not be read.")

  const base64 = toBase64(new Uint8Array(await blob.arrayBuffer()))

  return { id: uuid(), base64, bytes: blob.size, previewUrl: `data:${JPEG_TYPE};base64,${base64}` }
}

async function drawAsJpeg(bitmap: ImageBitmap): Promise<Blob | null> {
  const size = scaledSize(bitmap.width, bitmap.height)
  const canvas = document.createElement("canvas")

  canvas.width = size.width
  canvas.height = size.height

  const context = canvas.getContext("2d")

  if (!context) return null

  context.fillStyle = BACKGROUND
  context.fillRect(0, 0, size.width, size.height)
  context.drawImage(bitmap, 0, 0, size.width, size.height)
  bitmap.close()

  return new Promise(resolve => canvas.toBlob(resolve, JPEG_TYPE, JPEG_QUALITY))
}

function toBase64(bytes: Uint8Array): string {
  let binary = ""

  for (let start = 0; start < bytes.length; start += BASE64_CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(start, start + BASE64_CHUNK))
  }

  return btoa(binary)
}

export function addFeedbackImage(images: FeedbackImage[], image: FeedbackImage): FeedbackImage[] {
  if (images.length >= MAX_FEEDBACK_IMAGES) throw new FeedbackImageError(`Up to ${MAX_FEEDBACK_IMAGES} images.`)

  const totalBytes = images.reduce((total, current) => total + current.bytes, image.bytes)

  if (totalBytes > MAX_FEEDBACK_IMAGES_BYTES) throw new FeedbackImageError("The images are too large. Remove one and try again.")

  return [...images, image]
}

export function feedbackImageErrorMessage(error: unknown): string {
  return error instanceof FeedbackImageError ? error.message : "This image could not be read."
}
