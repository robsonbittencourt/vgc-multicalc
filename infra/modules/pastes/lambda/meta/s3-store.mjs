import { GetObjectCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"

const s3 = new S3Client({})

export function s3MetaStore(bucket) {
  async function put(key, body, contentType, { cacheControl, expires } = {}) {
    await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: contentType, ...(cacheControl ? { CacheControl: cacheControl } : {}), ...(expires ? { Expires: expires } : {}) }))
  }

  return {
    async getJson(key) {
      try {
        const response = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }))

        return JSON.parse(await response.Body.transformToString("utf8"))
      } catch (error) {
        if (error.name === "NoSuchKey" || error.$metadata?.httpStatusCode === 404) return null

        throw error
      }
    },

    async listKeys(prefix) {
      const keys = []
      let token

      do {
        const page = await s3.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, ContinuationToken: token }))

        keys.push(...(page.Contents ?? []).map(object => object.Key))
        token = page.NextContinuationToken
      } while (token)

      return keys
    },

    putJson: (key, value, options) => put(key, JSON.stringify(value), "application/json", options),

    putText: (key, text, contentType) => put(key, text, contentType)
  }
}
