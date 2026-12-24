import type { ReactNode } from 'react'

/**
 * Renders `**bold**`, `*italic*`, and `` `code` `` from content strings.
 *
 * Content files are plain typed arrays that several surfaces read, so they cannot hold JSX — but
 * a highlight or inline code identifier inside a bullet is genuinely part of the writing.
 */
function inlineCode(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={i}>{part.slice(1, -1)}</code>
    }
    return part
  })
}

export function rich(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return <code key={i}>{part.slice(1, -1)}</code>
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{inlineCode(part.slice(2, -2))}</strong>
    if (part.startsWith('*') && part.endsWith('*')) return <em key={i}>{inlineCode(part.slice(1, -1))}</em>
    return part
  })
}
