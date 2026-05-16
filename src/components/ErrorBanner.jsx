// ─── ErrorBanner ─────────────────────────────────────────────────────────────

/**
 * @param {{ message: string, onDismiss: () => void }} props
 */
export default function ErrorBanner({ message, onDismiss }) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="w-full max-w-3xl mx-auto rounded-xl border border-rose/30 bg-rose/5 p-4 flex items-start gap-3 animate-slide-up"
    >
      {/* Icon */}
      <div
        aria-hidden="true"
        className="flex-shrink-0 w-8 h-8 rounded-full border border-rose/30 bg-rose/10 flex items-center justify-center"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 4v4M7 10v.5" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="7" cy="7" r="5.5" stroke="#f43f5e" strokeWidth="1.2"/>
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-mono text-[10px] text-rose uppercase tracking-widest mb-1">
          Agent Error
        </p>
        <p className="font-body text-sm text-ink-muted">{message}</p>

        {message.includes('API_KEY') && (
          <div className="mt-3 p-3 rounded-lg bg-void border border-rim font-mono text-xs text-ink-faint leading-relaxed">
            <p className="text-amber mb-1">Setup required:</p>
            <p>1. Copy <code className="text-ink">.env.example</code> → <code className="text-ink">.env.local</code></p>
            <p>2. Add your key: <code className="text-ink">VITE_ANTHROPIC_API_KEY=sk-ant-…</code></p>
            <p>3. Restart dev server: <code className="text-ink">npm run dev</code></p>
          </div>
        )}
      </div>

      <button
        onClick={onDismiss}
        aria-label="Dismiss error"
        className="flex-shrink-0 text-ink-muted hover:text-rose transition-colors p-1 focus-visible:outline-amber"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  )
}
