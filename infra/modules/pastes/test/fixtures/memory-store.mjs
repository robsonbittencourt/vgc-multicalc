export function memoryStore(files = {}) {
  const options = {}

  return {
    files,
    options,
    getJson: async key => (files[key] ? structuredClone(files[key]) : null),
    listKeys: async prefix => Object.keys(files).filter(key => key.startsWith(prefix)),
    putJson: async (key, value, putOptions) => {
      files[key] = structuredClone(value)
      options[key] = putOptions
    },
    putText: async (key, text) => {
      files[key] = text
    }
  }
}
