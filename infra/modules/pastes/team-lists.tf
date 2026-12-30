data "archive_file" "team_lists" {
  type        = "zip"
  output_path = "${path.module}/.build/team-lists.zip"

  dynamic "source" {
    for_each = ["meta/game-data.mjs", "meta/names.mjs", "meta/s3-store.mjs", "team-list.mjs", "team-lists.mjs", "team-lists-job.mjs", "team-lists-store.mjs"]

    content {
      content  = file("${path.module}/lambda/${source.value}")
      filename = source.value
    }
  }
}

resource "aws_cloudwatch_log_group" "team_lists" {
  name              = "/aws/lambda/${var.name_prefix}-team-lists"
  retention_in_days = 14
}

resource "aws_iam_role" "team_lists" {
  name               = "${var.name_prefix}-team-lists"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

data "aws_iam_policy_document" "team_lists" {
  statement {
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.team_lists.arn}:*"]
  }

  statement {
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/api/teams/index/*", "${aws_s3_bucket.pastes.arn}/meta/game-data.json"]
  }

  statement {
    actions   = ["s3:PutObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/api/teams/index/first/*", "${aws_s3_bucket.pastes.arn}/api/teams/index/all/*"]
  }

  statement {
    actions   = ["s3:PutObject", "s3:DeleteObject"]
    resources = ["${aws_s3_bucket.pastes.arn}/api/teams/index/parts/*"]
  }

  statement {
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.pastes.arn]

    condition {
      test     = "StringLike"
      variable = "s3:prefix"
      values   = ["api/teams/index/parts/*"]
    }
  }
}

resource "aws_iam_role_policy" "team_lists" {
  name   = "${var.name_prefix}-team-lists"
  role   = aws_iam_role.team_lists.id
  policy = data.aws_iam_policy_document.team_lists.json
}

resource "aws_lambda_function" "team_lists" {
  function_name    = "${var.name_prefix}-team-lists"
  role             = aws_iam_role.team_lists.arn
  runtime          = "nodejs24.x"
  architectures    = ["arm64"]
  handler          = "team-lists.handler"
  filename         = data.archive_file.team_lists.output_path
  source_code_hash = data.archive_file.team_lists.output_base64sha256
  memory_size      = 1024
  timeout          = 60

  logging_config {
    log_format            = "JSON"
    application_log_level = "WARN"
    system_log_level      = "WARN"
    log_group             = aws_cloudwatch_log_group.team_lists.name
  }

  environment {
    variables = {
      PASTES_BUCKET = aws_s3_bucket.pastes.id
    }
  }

  depends_on = [aws_cloudwatch_log_group.team_lists, aws_iam_role_policy.team_lists]
}

resource "aws_lambda_permission" "team_lists" {
  statement_id   = "AllowPastesBucket"
  action         = "lambda:InvokeFunction"
  function_name  = aws_lambda_function.team_lists.function_name
  principal      = "s3.amazonaws.com"
  source_arn     = aws_s3_bucket.pastes.arn
  source_account = data.aws_caller_identity.current.account_id
}

resource "aws_s3_bucket_notification" "pastes" {
  bucket = aws_s3_bucket.pastes.id

  lambda_function {
    lambda_function_arn = aws_lambda_function.team_lists.arn
    events              = ["s3:ObjectCreated:*"]
    filter_prefix       = "api/teams/index/m-"
    filter_suffix       = ".json"
  }

  depends_on = [aws_lambda_permission.team_lists]
}
