import { FeedbackPage } from "@page-object/feedback-page"
import { Header } from "@page-object/header"

const header = new Header()
const feedback = new FeedbackPage()

const SMALL_ICON = "src/app/assets/icons/calc-128x128.png"
const MEDIUM_ICON = "src/app/assets/icons/calc-144x144.png"
const LARGE_ICON = "src/app/assets/icons/calc-152x152.png"
const LARGEST_ICON = "src/app/assets/icons/calc-192x192.png"

describe("Send feedback", () => {
  beforeEach(() => {
    header.openFeedback()
    feedback.isOpen()
  })

  it("Should send the message and the contact", () => {
    feedback.respondWith(201).sendIsDisabled().typeMessage("Tailwind is not doubling speed").fillContact("@rain_player").send()

    feedback.sentFeedbackIs({ message: "Tailwind is not doubling speed", contact: "@rain_player", images: 0 }).isSent().replyContactIs("@rain_player").remembersSentTicket("Tailwind is not doubling speed")
  })

  it("Should show the last 5 changes added from feedback", () => {
    feedback.showsImplementedFeedback(5)
  })

  it("Should enlarge a change image and close it with a click", () => {
    feedback.enlargeImplementedImage(1).enlargedImageIsTheImplementedImage(1).closeEnlargedImage().hasNoEnlargedImage()
  })

  it("Should count the characters of the message", () => {
    feedback.typeMessage("Great calc").messageCounterIs("10 / 4000")
  })

  it("Should send the attached images as JPEG", () => {
    feedback.respondWith(201).typeMessage("Wrong damage roll").attachImages(SMALL_ICON, MEDIUM_ICON).imageCountIs(2).send()

    feedback.sentFeedbackIs({ message: "Wrong damage roll", contact: "", images: 2 })
  })

  it("Should remove an attached image", () => {
    feedback.attachImages(SMALL_ICON, MEDIUM_ICON).imageCountIs(2).removeImage(0).imageCountIs(1)
  })

  it("Should keep only 3 images", () => {
    feedback.attachImages(SMALL_ICON, MEDIUM_ICON, LARGE_ICON, LARGEST_ICON).imageCountIs(3).errorIs("Up to 3 images.").addImagesIsDisabled()
  })

  it("Should start a new feedback after sending", () => {
    feedback.respondWith(201).typeMessage("Add Gen 3").attachImages(SMALL_ICON).send().isSent().hasNoReplyContact().repliesOnSite().sendAnother()

    feedback.messageIs("").messageCounterIs("0 / 4000").sendIsDisabled()
  })

  it("Should keep the message when the day is full", () => {
    feedback.respondWith(429, { error: "Daily limit reached" }).typeMessage("Please add Gen 3").send()

    feedback.errorIs("Feedback is closed for today. Try again tomorrow.").messageIs("Please add Gen 3").remembersNoTicket()
  })

  it("Should tell when the sender sent too many feedbacks", () => {
    feedback.respondWith(429, { error: "Too many requests" }).typeMessage("Please add Gen 3").send()

    feedback.errorIs("Too many messages from you. Try again in an hour.")
  })
})
