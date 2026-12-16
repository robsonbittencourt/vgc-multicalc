import { Component, computed, ElementRef, inject, signal, viewChild } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MatIcon } from "@angular/material/icon"
import { InputComponent } from "@shared/input/input.component"
import { WidgetComponent } from "@shared/widget/widget.component"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { addFeedbackImage, FeedbackImage, feedbackImageErrorMessage, MAX_FEEDBACK_IMAGES, prepareFeedbackImage } from "@app/services/feedback-image"
import { feedbackErrorMessage, FeedbackService, MAX_FEEDBACK_CONTACT_LENGTH, MAX_FEEDBACK_MESSAGE_LENGTH } from "@app/services/feedback.service"
import { IMPLEMENTED_FEEDBACK } from "@pages/feedback/implemented-feedback"

@Component({
  selector: "app-feedback-page",
  templateUrl: "./feedback-page.component.html",
  styleUrl: "./feedback-page.component.scss",
  imports: [MatButton, MatIcon, InputComponent, WidgetComponent, TranslatePipe]
})
export class FeedbackPageComponent {
  private feedbackService = inject(FeedbackService)

  readonly maxMessageLength = MAX_FEEDBACK_MESSAGE_LENGTH
  readonly maxContactLength = MAX_FEEDBACK_CONTACT_LENGTH
  readonly maxImages = MAX_FEEDBACK_IMAGES
  readonly implementedFeedback = IMPLEMENTED_FEEDBACK

  message = signal("")
  contact = signal("")
  images = signal<FeedbackImage[]>([])
  sending = signal(false)
  sent = signal(false)
  error = signal("")
  enlargedImage = signal("")

  private enlargedDialog = viewChild.required<ElementRef<HTMLDialogElement>>("enlargedDialog")

  canAddImages = computed(() => !this.sending() && this.images().length < MAX_FEEDBACK_IMAGES)
  canSend = computed(() => !this.sending() && this.message().trim() !== "")
  replyContact = computed(() => this.contact().trim())

  enlarge(image: string) {
    this.enlargedImage.set(image)
    this.enlargedDialog().nativeElement.showModal()
  }

  updateMessage(event: Event) {
    this.message.set((event.target as HTMLTextAreaElement).value)
  }

  async addImages(event: Event) {
    const input = event.target as HTMLInputElement
    const files = Array.from(input.files ?? [])

    input.value = ""
    this.error.set("")

    for (const file of files) {
      try {
        const image = await prepareFeedbackImage(file)

        this.images.set(addFeedbackImage(this.images(), image))
      } catch (error) {
        this.error.set(feedbackImageErrorMessage(error))

        return
      }
    }
  }

  removeImage(id: string) {
    this.images.update(images => images.filter(image => image.id !== id))
    this.error.set("")
  }

  async send() {
    this.sending.set(true)
    this.error.set("")

    try {
      await this.feedbackService.send({ message: this.message().trim(), contact: this.contact().trim(), images: this.images().map(image => image.base64) })
      this.sent.set(true)
    } catch (error) {
      this.error.set(feedbackErrorMessage(error))
    } finally {
      this.sending.set(false)
    }
  }

  sendAnother() {
    this.message.set("")
    this.contact.set("")
    this.images.set([])
    this.error.set("")
    this.sent.set(false)
  }
}
