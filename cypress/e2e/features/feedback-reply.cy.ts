import { MOBILE_SUITE } from "@cy-support/setup"
import { AnnouncementPopup } from "@page-object/announcement-popup"
import { feedbackTicket, FeedbackReplyPopup } from "@page-object/feedback-reply-popup"

const popup = new FeedbackReplyPopup()
const announcement = new AnnouncementPopup()

const TAILWIND = "3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19"
const INTIMIDATE = "8a1d4e2f-5b3c-4d7e-a6f9-0c2b4d6e8f10"

const TAILWIND_EXCERPT = "Tailwind is not doubling speed"
const INTIMIDATE_EXCERPT = "Intimidate is not applied to Charizard"

describe("Reply to a feedback", () => {
  it("Should show an implemented feedback and forget it after Don't show again", () => {
    popup.replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }] }).visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible().titleIs("Reply to Your Feedback").replyCountIs(1).isImplemented(0).replyIs(0, { excerpt: TAILWIND_EXCERPT, message: "Tailwind now doubles Speed in every calc." })

    popup.dismissForever().isHidden().storedTicketsAre([])

    popup.reopenSite().isHidden()
  })

  it("Should hide on Close but come back on the next visit", () => {
    popup.replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }] }).visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible().close().isHidden().storedTicketsAre([TAILWIND])

    popup.reopenSite().isVisible()
  })

  it("Should show the images between the paragraphs", () => {
    const blocks = [{ text: "Tailwind now doubles Speed in every calc." }, { image: `${TAILWIND}-1.png` }, { text: "It also shows in the Speed Calc." }, { image: `${TAILWIND}-2.png` }]

    popup.replyWith(TAILWIND, { status: "implemented", blocks }).visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible().blocksAre(0, [{ text: "Tailwind now doubles Speed in every calc." }, { image: `/api/feedback/status/${TAILWIND}-1.png` }, { text: "It also shows in the Speed Calc." }, { image: `/api/feedback/status/${TAILWIND}-2.png` }])
  })

  it("Should show the whole feedback sent with the reply instead of the excerpt", () => {
    const feedback = "Tailwind is not doubling speed in the Speed Calc.\n\nIt only works in the Team vs Many."

    popup.replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }], feedback }).visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible().youWroteIs(0, feedback)
  })

  it("Should show an answer without the Implemented label", () => {
    popup.replyWith(TAILWIND, { status: "answered", blocks: [{ text: "Tailwind only doubles the Speed of your own side." }] }).visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible().isAnswered(0).replyIs(0, { excerpt: TAILWIND_EXCERPT, message: "Tailwind only doubles the Speed of your own side." })
  })

  it("Should show every reply in the same popup", () => {
    popup
      .replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }] })
      .replyWith(INTIMIDATE, { status: "answered", blocks: [{ text: "Charizard has Blaze, so Intimidate applies as expected." }] })
      .visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT), feedbackTicket(INTIMIDATE, INTIMIDATE_EXCERPT))

    popup.isVisible().titleIs("Replies to Your Feedback").replyCountIs(2).isImplemented(0).isAnswered(1)
  })

  it("Should show nothing while there is no reply", () => {
    popup.noReplyFor(TAILWIND).visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.wasAsked(TAILWIND).isHidden().ticketWasCheckedNow(TAILWIND)
  })

  it("Should not ask again within 8 hours", () => {
    popup
      .noReplyFor(TAILWIND)
      .noReplyFor(INTIMIDATE)
      .visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT, { checkedHoursAgo: 7 }), feedbackTicket(INTIMIDATE, INTIMIDATE_EXCERPT))

    popup.wasAsked(INTIMIDATE).wasNotAsked(TAILWIND)
  })

  it("Should forget a ticket after 180 days without asking", () => {
    popup
      .noReplyFor(TAILWIND)
      .noReplyFor(INTIMIDATE)
      .visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT, { sentDaysAgo: 181 }), feedbackTicket(INTIMIDATE, INTIMIDATE_EXCERPT))

    popup.wasAsked(INTIMIDATE).wasNotAsked(TAILWIND).storedTicketsAre([INTIMIDATE])
  })

  it("Should hold the What's New popup until a slow reply arrives and show the reply first", () => {
    popup.replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }] }, 1500).visitWithTicketsAndAnnouncement(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    announcement.isHidden()
    popup.wasAsked(TAILWIND).isVisible()
    announcement.isHidden()

    popup.close().isHidden()
    announcement.isVisible()
  })

  it("Should show the reply before the What's New popup when both are ready at once", () => {
    popup.replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }] }).visitWithTicketsAndAnnouncement(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible()
    announcement.isHidden()

    popup.close().isHidden()
    announcement.isVisible()
  })

  it("Should stay open when leaving a paste page and show What's New only after it closes", () => {
    popup.replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }] }).visitPathWithTicketsAndAnnouncement("/paste", feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible()
    announcement.isHidden()

    popup.browserBackTo("/team-vs-many").isVisible()
    announcement.isHidden()

    popup.close().isHidden()
    announcement.isVisible()
  })
})

describe("Reply to a feedback on mobile", MOBILE_SUITE, () => {
  it("Should show the reply", () => {
    popup.replyWith(TAILWIND, { status: "implemented", blocks: [{ text: "Tailwind now doubles Speed in every calc." }] }).visitWithTickets(feedbackTicket(TAILWIND, TAILWIND_EXCERPT))

    popup.isVisible().replyIs(0, { excerpt: TAILWIND_EXCERPT, message: "Tailwind now doubles Speed in every calc." }).close().isHidden()
  })
})
