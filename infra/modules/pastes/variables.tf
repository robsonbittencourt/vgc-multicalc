variable "name_prefix" {
  type = string
}

variable "site_bucket_name" {
  type = string
}

variable "site_bucket_arn" {
  type = string
}

variable "active_release_parameter_name" {
  type = string
}

variable "active_release_parameter_arn" {
  type = string
}

variable "distribution_arn" {
  type = string
}

variable "public_origin" {
  type = string
}

variable "current_team_regulation" {
  type    = string
  default = "M-D"
}

variable "create_paste_concurrency" {
  type    = number
  default = 2
}

variable "tweet_images_concurrency" {
  type    = number
  default = 2
}

variable "paste_page_concurrency" {
  type    = number
  default = 5
}

variable "distribution_id" {
  type = string
}

variable "logs_bucket_name" {
  type    = string
  default = null
}

variable "logs_bucket_arn" {
  type    = string
  default = null
}

variable "team_stats_schedule" {
  type    = string
  default = "cron(0 3 * * ? *)"
}

variable "meta_schedule" {
  type    = string
  default = "cron(0 9 * * ? *)"
}

variable "meta_schedule_enabled" {
  type    = bool
  default = true
}

variable "collect_schedule" {
  type    = string
  default = "cron(30 8 * * ? *)"
}

variable "collect_schedule_enabled" {
  type    = bool
  default = true
}

variable "meta_email" {
  type    = string
  default = "all"

  validation {
    condition     = contains(["all", "errors", "off"], var.meta_email)
    error_message = "Use all, errors or off."
  }
}

variable "feedback_identity" {
  type = string
}

variable "feedback_sender" {
  type = string
}

variable "feedback_recipient" {
  type = string
}

variable "feedback_daily_limit" {
  type    = number
  default = 5
}
