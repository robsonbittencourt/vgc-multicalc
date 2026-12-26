import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"

const LIST_CACHE_CONTROL = "public, max-age=60"

const s3 = new S3Client({})

export function s3TeamListsStore(bucket) {
  return {
    async readIndex(key) {
      const response = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }))

      return { index: JSON.parse(await response.Body.transformToString("utf8")), version: response.ETag }
    },

    async putList(key, list) {
      await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: JSON.stringify(list), ContentType: "application/json", CacheControl: LIST_CACHE_CONTROL }))
    }
  }
}
