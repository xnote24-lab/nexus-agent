import ThinkingPulse from './ThinkingPulse'
import { ACTION_LABELS, ACTION_COLORS } from '../utils/parseAgentOutput'

// ─── Color maps ───────────────────────────────────────────────────────────────
const COLOR_MAP = {
  cyan: {
    badge: 'text-cyan border-cyan/30 bg-cyan/10',
    icon: 'text-cyan',
    glow: 'shadow-glow-cyan',
    border: 'border-cyan/30',
    dot: 'bg-cyan',
  },
  amber: {
    badge: 'text-amber border-amber/30 bg-amber/10',
    icon: 'text-amber',
    glow: 'shadow-glow-amber',
    border: 'border-amber/30',
    dot: 'bg-amber',
  },
  emerald: {
    badge: 'text-emerald border-emerald/30 bg-emerald/10',
    icon: 'text-emerald',
    glow: 'shadow-glow-emerald',
    border: 'border-emerald/30',
    dot: 'bg-emerald',
  },
}

// ─── Step icons ───────────────────────────────────────────────────────────────
function StepIcon({ action, className = '' }) {
  if (action === 'search') {
    return (
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className={className}>
        <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    )
  }
  if (action === 'analyze') {
    return (
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className={className}>
        <path d="M2 10l3-4 2 2 3-5 2 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className={className}>
      <path d="M2 7h10M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

// ─── Status icons ─────────────────────────────────────────────────────────────
function StatusIcon({ status }) {
  if (status === 'done') {
    return (
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-emerald">
        <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if (status === 'error') {
    return (
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-rose">
        <path d="M7 4v4M7 10v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  }
  if (status === 'running') {
    return <div aria-hidden="true" className="w-3.5 h-3.5 rounded-full border-2 border-amber border-t-transparent animate-spin" />
  }
  return <div aria-hidden="true" className="w-2 h-2 rounded-full bg-rim mx-0.5" />
}

/**
 * @param {{ step: object, index: number, isLast: boolean }} props
 */
export default function StepCard({ step, index, isLast }) {
  const colorKey = ACTION_COLORS[step.action] ?? 'cyan'
  const colors = COLOR_MAP[colorKey]
  const actionLabel = ACTION_LABELS[step.action] ?? step.action
  const isDone = step.status === 'done'
  const isRunning = step.status === 'running'
  const isPending = step.status === 'pending'

  return (
    <li
      aria-label={`Step ${index + 1}: ${step.title} — ${step.status}`}
      className={`relative flex gap-4 pb-6 animate-slide-up`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Vertical connector line */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-[19px] top-10 bottom-0 w-px bg-gradient-to-b from-rim to-transparent"
        />
      )}

      {/* Step number / status orb */}
      <div
        aria-hidden="true"
        className={`
          relative flex-shrink-0 w-10 h-10 rounded-full border flex items-center justify-center mt-0.5 z-10
          transition-all duration-500
          ${isRunning ? `${colors.border} ${colors.glow} bg-surface` : ''}
          ${isDone ? 'border-emerald/30 bg-emerald/5' : ''}
          ${isPending ? 'border-rim bg-panel' : ''}
        `}
      >
        {isRunning ? (
          <div className="absolute inset-0 rounded-full shimmer" />
        ) : null}
        <StatusIcon status={step.status} />
      </div>

      {/* Card body */}
      <div
        className={`
          flex-1 rounded-xl border bg-panel p-4 transition-all duration-500
          ${isRunning ? `${colors.border} ${colors.glow}` : 'border-rim'}
          ${isDone ? 'border-emerald/10 bg-emerald/[0.02]' : ''}
        `}
      >
        {/* Card header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Action badge */}
            <span
              className={`font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border ${colors.badge}`}
            >
              <StepIcon action={step.action} className={`inline mr-1 -mt-0.5 ${colors.icon}`} />
              {actionLabel}
            </span>

            <h3 className="font-display font-600 text-sm text-ink">
              {step.title}
            </h3>
          </div>

          <span
            className="font-mono text-[10px] text-ink-faint flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Query */}
        <p className="font-mono text-xs text-ink-muted mb-3 leading-relaxed">
          {step.query}
        </p>

        {/* Running indicator */}
        {isRunning && (
          <div className="border-t border-rim pt-3 mt-3">
            <ThinkingPulse label={`Running ${actionLabel.toLowerCase()}…`} />
          </div>
        )}

        {/* Result */}
        {isDone && step.result && (
          <details className="mt-2 group">
            <summary
              className="font-mono text-[10px] text-ink-muted cursor-pointer list-none flex items-center gap-2 hover:text-amber transition-colors"
              aria-label={`View result for step: ${step.title}`}
            >
              <svg
                aria-hidden="true"
                width="10" height="10" viewBox="0 0 10 10" fill="none"
                className="transition-transform group-open:rotate-90"
              >
                <path d="M3 2l4 3-4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              View findings ({step.result.length} chars)
            </summary>
            <div className="mt-3 p-3 rounded-lg bg-void border border-rim font-mono text-xs text-ink-muted leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
              {step.result}
            </div>
          </details>
        )}
      </div>
    </li>
  )
}
