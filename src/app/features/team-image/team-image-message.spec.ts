import { ENGLISH, Translate } from "@app/i18n/ui-text"
import { teamImageErrorMessage } from "@features/team-image/team-image-message"
import { TeamImageError } from "@ocr"
import { PostImagesError } from "@features/team-image/post-images"

describe("teamImageErrorMessage", () => {
  it("should list the fields that were not read", () => {
    const error = new TeamImageError("unreadable", [
      { position: 1, pokemon: "Malamar", fields: ["move 2", "Attack"] },
      { position: 3, pokemon: null, fields: ["name"] }
    ])

    const message = teamImageErrorMessage(error, ENGLISH)

    expect(message).toBe("This image is not sharp enough to read. Use a sharper or larger screenshot.\nMalamar: Move 2, Atk\nPokémon 3: Name")
  })

  it("should translate the message", () => {
    const translate: Translate = text => `[${text}]`

    const message = teamImageErrorMessage(new TeamImageError("too-small"), translate)

    expect(message).toBe("[This image is too small to read. Use a larger screenshot.]")
  })

  it("should ask for the images when a post cannot be opened", () => {
    const message = teamImageErrorMessage(new PostImagesError(), ENGLISH)

    expect(message).toBe("Could not open this post. Save its images and add them here.")
  })

  it("should have a message for an unexpected error", () => {
    const message = teamImageErrorMessage(new Error("decode"), ENGLISH)

    expect(message).toBe("This image could not be read.")
  })
})
