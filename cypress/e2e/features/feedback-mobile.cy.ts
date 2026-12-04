import { goToTeamVsManyMobile, MOBILE_SUITE } from "@cy-support/setup"
import { FeedbackPage } from "@page-object/feedback-page"
import { HeaderMobile } from "@page-object/header-mobile"

const headerMobile = new HeaderMobile()
const feedback = new FeedbackPage()

describe("Send feedback on mobile", MOBILE_SUITE, () => {
  beforeEach(() => {
    goToTeamVsManyMobile()
    headerMobile.openFeedback()
  })

  it("Should send the feedback from the menu", () => {
    feedback.isOpen().respondWith(201).typeMessage("Speed Calc is great").send()

    feedback.sentFeedbackIs({ message: "Speed Calc is great", contact: "", images: 0 }).isSent()
  })
})
