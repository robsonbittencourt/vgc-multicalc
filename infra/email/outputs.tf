output "domain" {
  value = aws_sesv2_email_identity.domain.email_identity
}

output "dkim_tokens" {
  value = aws_sesv2_email_identity.domain.dkim_signing_attributes[0].tokens
}

output "feedback_sender" {
  value = local.feedback_sender
}

output "feedback_recipient" {
  value = aws_sesv2_email_identity.feedback_recipient.email_identity
}
