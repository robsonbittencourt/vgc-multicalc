import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { SendEmailCommand, SESv2Client } from "@aws-sdk/client-sesv2"

const s3 = new S3Client({})
const ses = new SESv2Client({})

export function s3FeedbackStore(bucket) {
  return {
    async getCount(key) {
      try {
        const response = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }))

        return { count: Number(await response.Body.transformToString("utf8")) || 0, version: response.ETag }
      } catch (error) {
        if (error.name === "NoSuchKey" || error.$metadata?.httpStatusCode === 404) return { count: 0, version: null }

        throw error
      }
    },

    async putCount(key, count, version) {
      const condition = version ? { IfMatch: version } : { IfNoneMatch: "*" }

      try {
        await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: String(count), ContentType: "text/plain", ...condition }))

        return true
      } catch (error) {
        if (error.$metadata?.httpStatusCode === 412 || error.$metadata?.httpStatusCode === 409) return false

        throw error
      }
    },

    async putNew({ key, body, contentType }) {
      try {
        await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: contentType, IfNoneMatch: "*" }))

        return true
      } catch (error) {
        if (error.$metadata?.httpStatusCode === 412 || error.$metadata?.httpStatusCode === 409) return false

        throw error
      }
    }
  }
}

export function sesRawSender(from) {
  return async rawEmail => {
    await ses.send(new SendEmailCommand({ FromEmailAddress: from, Content: { Raw: { Data: Buffer.from(rawEmail, "utf8") } } }))
  }
}
