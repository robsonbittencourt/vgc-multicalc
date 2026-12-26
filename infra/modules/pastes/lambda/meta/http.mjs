export async function getJson(url) {
  const response = await fetch(url)

  if (!response.ok) throw new Error(`${response.status} ${url}`)

  return response.json()
}

export async function getText(url) {
  const response = await fetch(url)

  if (response.status === 404) return null
  if (!response.ok) throw new Error(`${response.status} ${url}`)

  return response.text()
}
