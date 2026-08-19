export type SummaryValue = string | number | string[] | undefined | null

/** Renders one `Label: value` line, normalising empty values and arrays. */
export function line(label: string, value: SummaryValue): string {
  if (Array.isArray(value)) return `${label}: ${value.length ? value.join(', ') : '—'}`
  if (value === undefined || value === null || value === '') return `${label}: —`
  return `${label}: ${value}`
}

/** Renders a `-- Heading --` block followed by its lines, then a blank line. */
export function section(heading: string, lines: string[]): string[] {
  return [`-- ${heading} --`, ...lines, '']
}

/** Joins a document title, a blank line, and any number of section blocks. */
export function document(title: string, blocks: string[][]): string {
  return [title, '', ...blocks.flat()].join('\n').trimEnd()
}
