import { requestLimiter } from "./core.mjs"
import { fromFunctionUrlEvent, withRejectionLog } from "./handlers.mjs"
import { pageFetcher, shortLinkOpener, TWEET_REQUESTS_PER_WINDOW, TWEET_WINDOW_MS, TWEETS_PER_INSTANCE_WINDOW, tweetImagesHandler } from "./tweet-images-core.mjs"

const tweetImages = withRejectionLog(
  tweetImagesHandler({
    fetchPage: pageFetcher(fetch),
    openShortLink: shortLinkOpener(fetch),
    now: () => new Date(),
    allowRequest: requestLimiter(TWEET_REQUESTS_PER_WINDOW, TWEET_WINDOW_MS),
    allowInstance: requestLimiter(TWEETS_PER_INSTANCE_WINDOW, TWEET_WINDOW_MS)
  }),
  console.warn
)

export const handler = async event => tweetImages(fromFunctionUrlEvent(event))
