import { Component, computed, inject } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { FeedbackReplyService } from "@app/services/feedback-reply.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-feedback-reply-popup",
  templateUrl: "./feedback-reply-popup.component.html",
  styleUrl: "./feedback-reply-popup.component.scss",
  imports: [MatButton, TranslatePipe]
})
export class FeedbackReplyPopupComponent {
  private feedbackReplyService = inject(FeedbackReplyService)

  readonly replies = this.feedbackReplyService.replies

  title = computed(() => (this.replies().length > 1 ? "Replies to Your Feedback" : "Reply to Your Feedback"))

  close() {
    this.feedbackReplyService.hide()
  }

  dismissForever() {
    this.feedbackReplyService.dismiss()
  }
}
