locals {
  meta_files = concat(["collect/report.mjs", "collect/text.mjs", "core.mjs", "generate-meta.mjs", "s3-store.mjs", "stats-core.mjs", "team-list.mjs"], [for file in fileset("${path.module}/lambda", "meta/*.mjs") : file], ["meta/game-data.json"])
}

data "archive_file" "generate_meta" {
  type        = "zip"
  output_path = "${path.module}/.build/generate-meta.zip"

  dynamic "source" {
    for_each = local.meta_files

    content {
      content  = file("${path.module}/lambda/${source.value}")
      filename = source.value
    }
  }
}

resource "aws_cloudwatch_log_group" "generate_meta" {
  name              = "/aws/lambda/${var.name_prefix}-generate-meta"
  retention_in_days = 14
}

resource "aws_iam_role" "generate_meta" {
  name               = "${var.name_prefix}-generate-meta"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

data "aws_iam_policy_document" "generate_meta" {
  statement {
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.generate_meta.arn}:*"]
  }

  statement {
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.pastes.arn]
  }

  statement {
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/teams/entries/*", "${aws_s3_bucket.pastes.arn}/api/pastes/*", "${aws_s3_bucket.pastes.arn}/collect/report.json"]
  }

  statement {
    actions   = ["s3:GetObject", "s3:PutObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/meta/*", "${aws_s3_bucket.pastes.arn}/api/meta/*"]
  }

  statement {
    actions = ["ses:SendEmail"]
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

resource "aws_iam_role_policy" "generate_meta" {
  name   = "${var.name_prefix}-generate-meta"
  role   = aws_iam_role.generate_meta.id
  policy = data.aws_iam_policy_document.generate_meta.json
}

resource "aws_lambda_function" "generate_meta" {
  function_name    = "${var.name_prefix}-generate-meta"
  role             = aws_iam_role.generate_meta.arn
  runtime          = "nodejs24.x"
  architectures    = ["arm64"]
  handler          = "generate-meta.handler"
  filename         = data.archive_file.generate_meta.output_path
  source_code_hash = data.archive_file.generate_meta.output_base64sha256
  memory_size      = 1024
  timeout          = 900

  logging_config {
    log_format            = "JSON"
    application_log_level = "WARN"
    system_log_level      = "WARN"
    log_group             = aws_cloudwatch_log_group.generate_meta.name
  }

  environment {
    variables = {
      PASTES_BUCKET           = aws_s3_bucket.pastes.id
      CURRENT_TEAM_REGULATION = var.current_team_regulation
      ENVIRONMENT             = endswith(var.name_prefix, "-dev") ? "dev" : "prod"
      EMAIL_LEVEL             = var.meta_email
      EMAIL_SENDER            = var.feedback_sender
      EMAIL_RECIPIENT         = var.feedback_recipient
    }
  }

  depends_on = [aws_cloudwatch_log_group.generate_meta, aws_iam_role_policy.generate_meta]
}

resource "aws_lambda_function_event_invoke_config" "generate_meta" {
  function_name          = aws_lambda_function.generate_meta.function_name
  maximum_retry_attempts = 0
}

resource "aws_iam_role" "generate_meta_schedule" {
  name               = "${var.name_prefix}-generate-meta-schedule"
  assume_role_policy = data.aws_iam_policy_document.scheduler_assume.json
}

resource "aws_iam_role_policy" "generate_meta_schedule" {
  name = "${var.name_prefix}-generate-meta-schedule"
  role = aws_iam_role.generate_meta_schedule.id
  policy = jsonencode({
    Version   = "2012-10-17"
    Statement = [{ Effect = "Allow", Action = "lambda:InvokeFunction", Resource = aws_lambda_function.generate_meta.arn }]
  })
}

resource "aws_scheduler_schedule" "generate_meta" {
  name                = "${var.name_prefix}-generate-meta"
  schedule_expression = var.meta_schedule
  state               = var.meta_schedule_enabled ? "ENABLED" : "DISABLED"

  flexible_time_window {
    mode = "OFF"
  }

  target {
    arn      = aws_lambda_function.generate_meta.arn
    role_arn = aws_iam_role.generate_meta_schedule.arn
  }
}
