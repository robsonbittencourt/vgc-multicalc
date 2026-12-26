locals {
  collect_files = concat(["collect-teams.mjs", "core.mjs", "s3-store.mjs", "team-list.mjs"], [for file in fileset("${path.module}/lambda", "{collect,meta}/*.mjs") : file])
}

data "archive_file" "collect_teams" {
  type        = "zip"
  output_path = "${path.module}/.build/collect-teams.zip"

  dynamic "source" {
    for_each = local.collect_files

    content {
      content  = file("${path.module}/lambda/${source.value}")
      filename = source.value
    }
  }
}

resource "aws_cloudwatch_log_group" "collect_teams" {
  name              = "/aws/lambda/${var.name_prefix}-collect-teams"
  retention_in_days = 14
}

resource "aws_iam_role" "collect_teams" {
  name               = "${var.name_prefix}-collect-teams"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

data "aws_iam_policy_document" "collect_teams" {
  statement {
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.collect_teams.arn}:*"]
  }

  statement {
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.pastes.arn]
  }

  statement {
    actions = ["s3:GetObject", "s3:PutObject"]
    resources = [
      "${aws_s3_bucket.pastes.arn}/collect/*",
      "${aws_s3_bucket.pastes.arn}/meta/limitless/*",
      "${aws_s3_bucket.pastes.arn}/teams/entries/*",
      "${aws_s3_bucket.pastes.arn}/api/pastes/*",
      "${aws_s3_bucket.pastes.arn}/api/teams/index/*"
    ]
  }

  statement {
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/meta/game-data.json"]
  }

  statement {
    actions   = ["cloudfront:CreateInvalidation"]
    resources = [var.distribution_arn]
  }
}

resource "aws_iam_role_policy" "collect_teams" {
  name   = "${var.name_prefix}-collect-teams"
  role   = aws_iam_role.collect_teams.id
  policy = data.aws_iam_policy_document.collect_teams.json
}

resource "aws_lambda_function" "collect_teams" {
  function_name    = "${var.name_prefix}-collect-teams"
  role             = aws_iam_role.collect_teams.arn
  runtime          = "nodejs24.x"
  architectures    = ["arm64"]
  handler          = "collect-teams.handler"
  filename         = data.archive_file.collect_teams.output_path
  source_code_hash = data.archive_file.collect_teams.output_base64sha256
  memory_size      = 1024
  timeout          = 900

  logging_config {
    log_format            = "JSON"
    application_log_level = "WARN"
    system_log_level      = "WARN"
    log_group             = aws_cloudwatch_log_group.collect_teams.name
  }

  environment {
    variables = {
      PASTES_BUCKET           = aws_s3_bucket.pastes.id
      CURRENT_TEAM_REGULATION = var.current_team_regulation
      DISTRIBUTION_ID         = var.distribution_id
    }
  }

  depends_on = [aws_cloudwatch_log_group.collect_teams, aws_iam_role_policy.collect_teams]
}

resource "aws_lambda_function_event_invoke_config" "collect_teams" {
  function_name          = aws_lambda_function.collect_teams.function_name
  maximum_retry_attempts = 0
}

resource "aws_iam_role" "collect_teams_schedule" {
  name               = "${var.name_prefix}-collect-teams-schedule"
  assume_role_policy = data.aws_iam_policy_document.scheduler_assume.json
}

resource "aws_iam_role_policy" "collect_teams_schedule" {
  name = "${var.name_prefix}-collect-teams-schedule"
  role = aws_iam_role.collect_teams_schedule.id
  policy = jsonencode({
    Version   = "2012-10-17"
    Statement = [{ Effect = "Allow", Action = "lambda:InvokeFunction", Resource = aws_lambda_function.collect_teams.arn }]
  })
}

resource "aws_scheduler_schedule" "collect_teams" {
  name                = "${var.name_prefix}-collect-teams"
  schedule_expression = var.collect_schedule
  state               = var.collect_schedule_enabled ? "ENABLED" : "DISABLED"

  flexible_time_window {
    mode = "OFF"
  }

  target {
    arn      = aws_lambda_function.collect_teams.arn
    role_arn = aws_iam_role.collect_teams_schedule.arn
  }
}
