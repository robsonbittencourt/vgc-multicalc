import { DeleteObjectCommand, GetObjectCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"

const LIST_CACHE_CONTROL = "public, max-age=60"
const PART_CACHE_CONTROL = "public, max-age=31536000, immutable"

const s3 = new S3Client({})

export function s3TeamListsStore(bucket) {
  return {
    async readIndex(key) {
      const response = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }))

      return { index: JSON.parse(await response.Body.transformToString("utf8")), version: response.ETag }
    },

    async putList(key, list) {
      await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: JSON.stringify(list), ContentType: "application/json", CacheControl: LIST_CACHE_CONTROL }))
    },

    async listParts(prefix) {
      const { Contents = [] } = await s3.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix }))

      return Contents.map(({ Key, LastModified }) => ({ key: Key, modified: LastModified.getTime() }))
    },

    async putPart(key, text) {
      await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: text, ContentType: "application/json", CacheControl: PART_CACHE_CONTROL }))
    },

    async deletePart(key) {
      await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }))
    }
  }
}
