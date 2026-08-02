let counter = 0

/**
 * Generate a process-unique id. Zag machines require a stable `id` to build
 * the ids/aria relationships between parts. We prefer the host element's own
 * `id` when present and fall back to one of these.
 */
export function uid(prefix = "stimulus-zag"): string {
  counter += 1
  return `${prefix}-${counter}`
}
