import { useState, useRef, useId } from 'react'

// ─── Example goals for quick start ───────────────────────────────────────────
const EXAMPLES = [
  'What are the best open-source LLM frameworks in 2025?',
  'Compare React, Vue and Svelte for a large-scale app in 2025',
  'What is the state of quantum computing and when will it be practical?',
  'Explain retrieval-augmented generation (RAG) and its best practices',
]

/**
 * @param {{ onSubmit: (goal: string) => void, isLoading: boolean }} props
 */
export default function GoalInput({ onSubmit, isLoading }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)
  const inputId = useId()
  const descId = useId()

  const handleSubmit = () => {
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    onSubmit(trimmed)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleExample = (ex) => {
    setValue(ex)
    textareaRef.current?.focus()
  }

  return (
    <section
      aria-labelledby="goal-heading"
      className="w-full max-w-3xl mx-auto"
    >
      {/* Headline */}
      <div className="text-center mb-10">
        <div
          aria-hidden="true"
          className="inline-flex items-center gap-2 font-mono text-[11px] text-amber tracking-widest uppercase mb-4 px-3 py-1.5 rounded border border-amber/20 bg-amber/5"
        >
          <span className="w-1 h-1 rounded-full bg-amber animate-pulse" />
          Autonomous Research Agent
        </div>

        <h1
          id="goal-heading"
          className="font-display text-4xl sm:text-5xl font-800 text-ink leading-tight tracking-tight"
        >
          What should<br />
          <span className="text-amber text-glow-amber">NEXUS</span> research?
        </h1>

        <p className="mt-4 text-ink-muted text-base font-body max-w-md mx-auto">
          Enter any goal. NEXUS will autonomously plan, research using live web data, and synthesize a comprehensive answer.
        </p>
      </div>

      {/* Input area */}
      <div className="relative rounded-xl border border-rim bg-panel overflow-hidden focus-within:border-amber/50 focus-within:shadow-glow-amber transition-all duration-300">
        <label htmlFor={inputId} className="sr-only">
          Enter your research goal
        </label>

        <textarea
          id={inputId}
          ref={textareaRef}
          aria-describedby={descId}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. What are the most promising AI agents frameworks right now?"
          rows={4}
          disabled={isLoading}
          className="w-full bg-transparent text-ink font-body text-base px-6 pt-5 pb-3 resize-none focus:outline-none placeholder:text-ink-faint disabled:opacity-50 disabled:cursor-not-allowed"
        />

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-rim bg-surface/40">
          <span
            id={descId}
            className="font-mono text-[11px] text-ink-faint"
          >
            ⌘ + Enter to run
          </span>

          <button
            onClick={handleSubmit}
            disabled={!value.trim() || isLoading}
            aria-label="Run NEXUS agent"
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-amber text-void font-display font-600 text-sm tracking-tight transition-all duration-200 hover:shadow-glow-amber hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none focus-visible:outline-white"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Run Agent
          </button>
        </div>
      </div>

      {/* Quick examples */}
      <div className="mt-6">
        <p
          className="font-mono text-[10px] text-ink-faint uppercase tracking-widest mb-3 text-center"
          aria-hidden="true"
        >
          — Try an example —
        </p>
        <ul
          className="flex flex-wrap gap-2 justify-center"
          aria-label="Example research goals"
        >
          {EXAMPLES.map((ex) => (
            <li key={ex}>
              <button
                onClick={() => handleExample(ex)}
                disabled={isLoading}
                className="font-body text-xs text-ink-muted border border-rim rounded-full px-3 py-1.5 hover:border-amber/40 hover:text-amber hover:bg-amber/5 transition-all duration-200 disabled:opacity-40 focus-visible:outline-amber"
              >
                {ex}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
