const LEGACY_FIELD_CONTEXTS: Record<string, string> = { "team-vs-many": "multi" }

export function contextFieldData(fields: Record<string, any> | null | undefined, context: string): any {
  return fields?.[context] ?? fields?.[LEGACY_FIELD_CONTEXTS[context]] ?? null
}
