const MAX_WILDCARDS = 10

export function refreshedPaths(pasteIds) {
  return [...pasteIds.map(id => `/api/pastes/${id}`), ...(pasteIds.length > MAX_WILDCARDS ? ["/paste/*"] : pasteIds.map(id => `/paste/${id}*`))]
}
