import { useMemo } from 'react'

// ─── Lightweight markdown → React renderer ────────────────────────────────────
// Handles: ## headings, **bold**, `code`, bullet lists, numbered lists, paragraphs

function parseMarkdown(text) {
  const lines = text.split('\n')
  const elements = []
  let key = 0
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    // Skip empty lines (used as separators)
    if (line.trim() === '') { i++; continue }

    // ## H2 heading
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={key++} className="font-display font-700 text-xl text-ink mt-6 mb-3">
          {inlineFormat(line.slice(3))}
        </h2>
      )
      i++; continue
    }

    // ### H3 heading
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={key++} className="font-display font-600 text-base text-ink mt-4 mb-2">
          {inlineFormat(line.slice(4))}
        </h3>
      )
      i++; continue
    }

    // # H1 heading
    if (line.startsWith('# ')) {
      elements.push(
        <h2 key={key++} className="font-display font-700 text-2xl text-amber mt-4 mb-3">
          {inlineFormat(line.slice(2))}
        </h2>
      )
      i++; continue
    }

    // Bullet list (-, *, •)
    if (/^[-*•]\s/.test(line)) {
      const items = []
      while (i < lines.length && /^[-*•]\s/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*•]\s/, ''))
        i++
      }
      elements.push(
        <ul key={key++} className="space-y-1.5 my-3 ml-4" role="list">
          {items.map((item, j) => (
            <li key={j} className="flex gap-2 text-ink-muted text-sm leading-relaxed">
              <span aria-hidden="true" className="text-amber mt-0.5 flex-shrink-0">▸</span>
              <span>{inlineFormat(item)}</span>
            </li>
          ))}
        </ul>
      )
      continue
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''))
        i++
      }
      elements.push(
        <ol key={key++} className="space-y-1.5 my-3 ml-4 list-decimal list-inside" role="list">
          {items.map((item, j) => (
            <li key={j} className="text-ink-muted text-sm leading-relaxed">
              {inlineFormat(item)}
            </li>
          ))}
        </ol>
      )
      continue
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      elements.push(<hr key={key++} className="border-rim my-4" />)
      i++; continue
    }

    // Regular paragraph
    elements.push(
      <p key={key++} className="text-ink-muted text-sm leading-relaxed my-2">
        {inlineFormat(line)}
      </p>
    )
    i++
  }

  return elements
}

// Inline formatting: **bold**, `code`, *italic*
function inlineFormat(text) {
  const parts = []
  // Split on **bold**, `code`, or *italic*
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g
  let last = 0
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index))

    const token = match[0]
    if (token.startsWith('**')) {
      parts.push(<strong key={match.index} className="text-ink font-600">{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('`')) {
      parts.push(
        <code key={match.index} className="font-mono text-[11px] text-amber bg-amber/10 px-1.5 py-0.5 rounded">
          {token.slice(1, -1)}
        </code>
      )
    } else if (token.startsWith('*')) {
      parts.push(<em key={match.index} className="text-ink italic">{token.slice(1, -1)}</em>)
    }
    last = match.index + token.length
  }

  if (last < text.length) parts.push(text.slice(last))
  return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : parts
}

// ─── ResultPanel ──────────────────────────────────────────────────────────────

/**
 * @param {{ answer: string, goal: string, stepCount: number, onReset: () => void }} props
 */
export default function ResultPanel({ answer, goal, stepCount, onReset }) {
  const rendered = useMemo(() => parseMarkdown(answer), [answer])

  const handleCopy = () => {
    navigator.clipboard.writeText(answer).catch(console.error)
  }

  return (
    <section
      aria-labelledby="result-heading"
      className="w-full max-w-3xl mx-auto animate-slide-up"
    >
      {/* Result header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {/* Emerald orb */}
          <div
            aria-hidden="true"
            className="w-8 h-8 rounded-full border border-emerald/40 bg-emerald/10 flex items-center justify-center shadow-glow-emerald"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7l3 3 6-6" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div>
            <h2
              id="result-heading"
              className="font-display font-700 text-base text-ink"
            >
              Research Complete
            </h2>
            <p className="font-mono text-[10px] text-ink-muted">
              {stepCount} steps executed · Synthesized answer ready
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            aria-label="Copy answer to clipboard"
            className="font-mono text-xs text-ink-muted border border-rim rounded-lg px-3 py-1.5 hover:border-ink-faint hover:text-ink transition-all duration-200 focus-visible:outline-amber"
          >
            Copy
          </button>
          <button
            onClick={onReset}
            aria-label="Start a new research session"
            className="font-mono text-xs text-amber border border-amber/30 rounded-lg px-3 py-1.5 hover:bg-amber/10 transition-all duration-200 focus-visible:outline-amber"
          >
            New Goal
          </button>
        </div>
      </div>

      {/* Answer card */}
      <article
        aria-label="Final synthesized answer"
        className="rounded-xl border border-emerald/20 bg-panel p-6 shadow-glow-emerald/30"
      >
        {/* Decorative top bar */}
        <div aria-hidden="true" className="flex gap-1 mb-6">
          <div className="h-0.5 flex-1 bg-gradient-to-r from-emerald/50 via-emerald/20 to-transparent rounded" />
        </div>

        {/* Rendered markdown content */}
        <div className="prose-nexus">
          {rendered}
        </div>

        {/* Footer */}
        <div
          aria-hidden="true"
          className="mt-8 pt-4 border-t border-rim flex items-center justify-between"
        >
          <span className="font-mono text-[10px] text-ink-faint">
            NEXUS · Autonomous Research Agent
          </span>
          <span className="font-mono text-[10px] text-ink-faint">
            {new Date().toLocaleTimeString()}
          </span>
        </div>
      </article>
    </section>
  )
}
