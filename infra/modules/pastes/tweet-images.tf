data "archive_file" "tweet_images" {
  type        = "zip"
  output_path = "${path.module}/.build/tweet-images.zip"

  dynamic "source" {
    for_each = ["core.mjs", "handlers.mjs", "tweet-images-core.mjs", "tweet-images.mjs"]

    content {
      content  = file("${path.module}/lambda/${source.value}")
      filename = source.value
    }
  }
}

resource "aws_cloudwatch_log_group" "tweet_images" {
  name              = "/aws/lambda/${var.name_prefix}-tweet-images"
  retention_in_days = 14
}

resource "aws_iam_role" "tweet_images" {
  name               = "${var.name_prefix}-tweet-images"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

data "aws_iam_policy_document" "tweet_images" {
  statement {
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.tweet_images.arn}:*"]
  }
}

resource "aws_iam_role_policy" "tweet_images" {
  name   = "${var.name_prefix}-tweet-images"
  role   = aws_iam_role.tweet_images.id
  policy = data.aws_iam_policy_document.tweet_images.json
}

resource "aws_lambda_function" "tweet_images" {
  function_name                  = "${var.name_prefix}-tweet-images"
  role                           = aws_iam_role.tweet_images.arn
  runtime                        = "nodejs24.x"
  architectures                  = ["arm64"]
  handler                        = "tweet-images.handler"
  filename                       = data.archive_file.tweet_images.output_path
  source_code_hash               = data.archive_file.tweet_images.output_base64sha256
  memory_size                    = 256
  timeout                        = 5
  reserved_concurrent_executions = var.tweet_images_concurrency

  logging_config {
    log_format            = "JSON"
    application_log_level = "WARN"
    system_log_level      = "WARN"
    log_group             = aws_cloudwatch_log_group.tweet_images.name
  }

  depends_on = [aws_cloudwatch_log_group.tweet_images, aws_iam_role_policy.tweet_images]
}

resource "aws_lambda_function_url" "tweet_images" {
  function_name      = aws_lambda_function.tweet_images.function_name
  authorization_type = "AWS_IAM"
}

resource "aws_lambda_permission" "tweet_images_url" {
  statement_id           = "AllowCloudFrontInvokeFunctionUrl"
  action                 = "lambda:InvokeFunctionUrl"
  function_name          = aws_lambda_function.tweet_images.function_name
  principal              = "cloudfront.amazonaws.com"
  source_arn             = var.distribution_arn
  function_url_auth_type = "AWS_IAM"
}

resource "aws_lambda_permission" "tweet_images" {
  statement_id             = "AllowCloudFrontInvokeFunction"
  action                   = "lambda:InvokeFunction"
  function_name            = aws_lambda_function.tweet_images.function_name
  principal                = "cloudfront.amazonaws.com"
  source_arn               = var.distribution_arn
  invoked_via_function_url = true
}
