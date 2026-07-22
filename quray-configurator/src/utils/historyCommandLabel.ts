/**
 * Single place for history row labels. Prefer the command's own description;
 * fall back when a command was recorded without one.
 */
export function formatHistoryCommandLabel(description?: string): string {
  const trimmed = description?.trim()
  return trimmed && trimmed.length > 0 ? trimmed : 'Edit'
}
