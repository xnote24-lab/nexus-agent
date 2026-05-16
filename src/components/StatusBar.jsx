// ─── StatusBar ────────────────────────────────────────────────────────────────
// Fixed bottom status bar showing agent progress

const PHASE_LABELS = {
  idle: null,
  planning: { text: 'Decomposing goal → Building execution plan', color: 'text-cyan' },
  executing: { text: 'Executing steps autonomously', color: 'text-amber' },
  synthesizing: { text: 'Synthesizing research into final answer', color: 'text-emerald' },
  done: { text: 'Research complete', color: 'text-emerald' },
  error: { text: 'Agent encountered an error', color: 'text-rose' },
}

/**
 * @param {{ status: string, currentStepId: number|null, totalSteps: number, doneSteps: number, onStop: () => void }} props
 */
export default function StatusBar({ status, currentStepId, totalSteps, doneSteps, onStop }) {
  const phase = PHASE_LABELS[status]
  if (!phase) return null

  const isRunning = ['planning', 'executing', 'synthesizing'].includes(status)
  const progress = totalSteps > 0 ? (doneSteps / totalSteps) * 100 : 0

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Agent status: ${phase.text}`}
      className="fixed bottom-0 left-0 right-0 border-t border-rim bg-void/90 backdrop-blur-md z-40"
    >
      {/* Progress track */}
      {isRunning && totalSteps > 0 && (
        <div
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          role="progressbar"
          aria-label="Execution progress"
          className="h-0.5 bg-rim overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-amber via-amber to-amber/50 transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6 h-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isRunning && (
            <div aria-hidden="true" className="flex items-center gap-1">
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  className="w-1 h-1 rounded-full bg-amber"
                  style={{ animation: `dotBounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
                />
              ))}
            </div>
          )}

          <span className={`font-mono text-[11px] ${phase.color}`}>
            {phase.text}
            {currentStepId && status === 'executing' && (
              <span className="text-ink-faint ml-2">· step {currentStepId}/{totalSteps}</span>
            )}
          </span>
        </div>

        {isRunning && (
          <button
            onClick={onStop}
            aria-label="Stop the agent"
            className="font-mono text-[11px] text-ink-muted hover:text-rose transition-colors px-2 py-0.5 rounded border border-transparent hover:border-rose/30 focus-visible:outline-amber"
          >
            ✕ Stop
          </button>
        )}
      </div>

      <style>{`
        @keyframes dotBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-3px); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
