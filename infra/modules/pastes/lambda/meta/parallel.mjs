const CONCURRENCY = 16

export async function inParallel(items, work) {
  const results = []
  let next = 0

  async function worker() {
    while (next < items.length) {
      const index = next++
      results[index] = await work(items[index])
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, worker))

  return results
}
