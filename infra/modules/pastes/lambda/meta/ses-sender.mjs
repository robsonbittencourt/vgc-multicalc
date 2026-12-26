import { SendEmailCommand, SESv2Client } from "@aws-sdk/client-sesv2"

const ses = new SESv2Client({})
const content = data => ({ Data: data, Charset: "UTF-8" })

export function sesSender({ from, to }) {
  return async ({ subject, text, html }) => {
    await ses.send(new SendEmailCommand({ FromEmailAddress: from, Destination: { ToAddresses: [to] }, Content: { Simple: { Subject: content(subject), Body: { Text: content(text), Html: content(html) } } } }))
  }
}
