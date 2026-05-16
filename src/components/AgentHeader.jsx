// ─── AgentHeader ──────────────────────────────────────────────────────────────
// Top navigation bar with branding and status indicator

/**
 * @param {{ status: string, onReset: () => void }} props
 */
export default function AgentHeader({ status, onReset }) {
  const isActive = ['planning', 'executing', 'synthesizing'].includes(status)

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 border-b border-rim bg-void/80 backdrop-blur-md"
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3">
          {/* Animated logo mark */}
          <div
            aria-hidden="true"
            className={`relative w-7 h-7 flex items-center justify-center ${isActive ? 'animate-pulse-slow' : ''}`}
          >
            <div className="absolute inset-0 rounded border border-amber/40" />
            <div className="absolute inset-1 rounded border border-amber/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-amber" />
          </div>

          <span className="font-display font-700 text-lg tracking-tight text-ink">
            NEX<span className="text-amber">US</span>
          </span>

          <span className="hidden sm:inline font-mono text-[10px] text-ink-muted tracking-widest uppercase ml-1">
            Autonomous Agent
          </span>
        </div>

        {/* Status + Controls */}
        <div className="flex items-center gap-4">
          <StatusDot status={status} />

          {status !== 'idle' && (
            <button
              onClick={onReset}
              aria-label="Reset agent and start over"
              className="font-mono text-xs text-ink-muted hover:text-rose transition-colors px-2 py-1 rounded border border-transparent hover:border-rose/30 focus-visible:outline-amber"
            >
              ↺ Reset
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

// ─── Status Dot ──────────────────────────────────────────────────────────────
function StatusDot({ status }) {
  const config = {
    idle: { color: 'bg-ink-faint', label: 'Idle', pulse: false },
    planning: { color: 'bg-cyan', label: 'Planning…', pulse: true },
    executing: { color: 'bg-amber', label: 'Executing…', pulse: true },
    synthesizing: { color: 'bg-emerald', label: 'Synthesizing…', pulse: true },
    done: { color: 'bg-emerald', label: 'Complete', pulse: false },
    error: { color: 'bg-rose', label: 'Error', pulse: false },
  }

  const { color, label, pulse } = config[status] ?? config.idle

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Agent status: ${label}`}
      className="flex items-center gap-2"
    >
      <span
        aria-hidden="true"
        className={`w-2 h-2 rounded-full ${color} ${pulse ? 'animate-pulse' : ''}`}
      />
      <span className="font-mono text-[11px] text-ink-muted">{label}</span>
    </div>
  )
}
