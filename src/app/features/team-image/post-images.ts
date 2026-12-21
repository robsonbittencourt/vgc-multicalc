export interface PostLink {
  user: string
  id: string
}

export class PostImagesError extends Error {
  constructor() {
    super("Could not open the post")
  }
}

const POST_LINK = /^\s*(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|fixvx)\.com\/([A-Za-z0-9_]{1,15})(?:\/web)?\/status\/(\d{1,19})(?:[/?#]\S*)?\s*$/i
const SHORT_LINK = /^\s*(?:https?:\/\/)?(t\.co)\/([A-Za-z0-9]{1,15})\s*$/i
const POSTS_API = "/api/tweets"

export function postLink(text: string): PostLink | null {
  const match = POST_LINK.exec(text) ?? SHORT_LINK.exec(text)

  return match ? { user: match[1], id: match[2] } : null
}

export async function postImages({ user, id }: PostLink): Promise<File[]> {
  const { images } = (await (await download(`${POSTS_API}/${user}/${id}`)).json()) as { images: string[] }

  return Promise.all(images.map(async (url, index) => new File([await (await download(url)).blob()], `post-${index + 1}.jpg`, { type: "image/jpeg" })))
}

async function download(url: string): Promise<Response> {
  const response = await fetch(url).catch(() => null)

  if (!response?.ok) throw new PostImagesError()

  return response
}
