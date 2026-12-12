let counter = 0

/** Generate a monotonically increasing unique element ID. */
export function genId(prefix = 'qc'): string {
  counter += 1
  return `${prefix}-${counter}`
}
