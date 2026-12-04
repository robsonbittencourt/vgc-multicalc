locals {
  domain          = "vgcmulticalc.com"
  feedback_sender = "feedback@vgcmulticalc.com"
}

variable "feedback_recipient" {
  type = string
}

resource "aws_sesv2_email_identity" "domain" {
  email_identity = local.domain
}

resource "aws_sesv2_email_identity" "feedback_recipient" {
  email_identity = var.feedback_recipient
}
