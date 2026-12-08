data "aws_caller_identity" "current" {}

data "aws_region" "current" {}

data "archive_file" "send_feedback" {
  type        = "zip"
  output_path = "${path.module}/.build/send-feedback.zip"

  dynamic "source" {
    for_each = ["core.mjs", "handlers.mjs", "feedback-core.mjs", "feedback-handlers.mjs", "feedback-store.mjs", "send-feedback.mjs"]

    content {
      content  = file("${path.module}/lambda/${source.value}")
      filename = source.value
    }
  }
}

resource "aws_cloudwatch_log_group" "send_feedback" {
  name              = "/aws/lambda/${var.name_prefix}-send-feedback"
  retention_in_days = 14
}

resource "aws_iam_role" "send_feedback" {
  name               = "${var.name_prefix}-send-feedback"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

data "aws_iam_policy_document" "send_feedback" {
  statement {
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.send_feedback.arn}:*"]
  }

  statement {
    actions   = ["s3:GetObject", "s3:PutObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/feedback/count/*"]
  }

  statement {
    actions   = ["s3:PutObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/feedback/messages/*"]
  }

  statement {
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.pastes.arn]
  }

  statement {
    actions = ["ses:SendEmail", "ses:SendRawEmail"]
    resources = [
      "arn:aws:ses:${data.aws_region.current.region}:${data.aws_caller_identity.current.account_id}:identity/${var.feedback_identity}",
      "arn:aws:ses:${data.aws_region.current.region}:${data.aws_caller_identity.current.account_id}:identity/${var.feedback_recipient}"
    ]

    condition {
      test     = "StringEquals"
      variable = "ses:FromAddress"
      values   = [var.feedback_sender]
    }
  }
}

resource "aws_iam_role_policy" "send_feedback" {
  name   = "${var.name_prefix}-send-feedback"
  role   = aws_iam_role.send_feedback.id
  policy = data.aws_iam_policy_document.send_feedback.json
}

resource "aws_lambda_function" "send_feedback" {
  function_name                  = "${var.name_prefix}-send-feedback"
  role                           = aws_iam_role.send_feedback.arn
  runtime                        = "nodejs24.x"
  architectures                  = ["arm64"]
  handler                        = "send-feedback.handler"
  filename                       = data.archive_file.send_feedback.output_path
  source_code_hash               = data.archive_file.send_feedback.output_base64sha256
  memory_size                    = 512
  timeout                        = 10
  reserved_concurrent_executions = 1

  logging_config {
    log_format            = "JSON"
    application_log_level = "WARN"
    system_log_level      = "WARN"
    log_group             = aws_cloudwatch_log_group.send_feedback.name
  }

  environment {
    variables = {
      PASTES_BUCKET        = aws_s3_bucket.pastes.id
      FEEDBACK_SENDER      = var.feedback_sender
      FEEDBACK_RECIPIENT   = var.feedback_recipient
      FEEDBACK_DAILY_LIMIT = tostring(var.feedback_daily_limit)
    }
  }

  depends_on = [aws_cloudwatch_log_group.send_feedback, aws_iam_role_policy.send_feedback]
}

resource "aws_lambda_function_url" "send_feedback" {
  function_name      = aws_lambda_function.send_feedback.function_name
  authorization_type = "AWS_IAM"
}

resource "aws_lambda_permission" "send_feedback_url" {
  statement_id           = "AllowCloudFrontInvokeFunctionUrl"
  action                 = "lambda:InvokeFunctionUrl"
  function_name          = aws_lambda_function.send_feedback.function_name
  principal              = "cloudfront.amazonaws.com"
  source_arn             = var.distribution_arn
  function_url_auth_type = "AWS_IAM"
}

resource "aws_lambda_permission" "send_feedback" {
  statement_id             = "AllowCloudFrontInvokeFunction"
  action                   = "lambda:InvokeFunction"
  function_name            = aws_lambda_function.send_feedback.function_name
  principal                = "cloudfront.amazonaws.com"
  source_arn               = var.distribution_arn
  invoked_via_function_url = true
}

resource "aws_s3_bucket_lifecycle_configuration" "pastes" {
  bucket = aws_s3_bucket.pastes.id

  rule {
    id     = "expire-feedback-counters"
    status = "Enabled"

    filter {
      prefix = "feedback/count/"
    }

    expiration {
      days = 7
    }
  }

  rule {
    id     = "expire-feedback-messages"
    status = "Enabled"

    filter {
      prefix = "feedback/messages/"
    }

    expiration {
      days = 180
    }
  }

  rule {
    id     = "expire-feedback-replies"
    status = "Enabled"

    filter {
      prefix = "api/feedback/status/"
    }

    expiration {
      days = 180
    }
  }
}
