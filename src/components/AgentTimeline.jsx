import StepCard from './StepCard'
import ThinkingPulse from './ThinkingPulse'

/**
 * Renders the planning + execution timeline.
 * @param {{ status: string, goal: string, steps: Array, isLoading: boolean }} props
 */
export default function AgentTimeline({ status, goal, steps, isLoading }) {
  const isPlanning = status === 'planning'
  const isSynthesizing = status === 'synthesizing'

  return (
    <section
      aria-labelledby="timeline-heading"
      aria-live="polite"
      aria-busy={isLoading}
      className="w-full max-w-3xl mx-auto animate-fade-in"
    >
      {/* Goal recap banner */}
      <div className="flex items-start gap-3 mb-8 p-4 rounded-xl border border-rim bg-panel">
        <div aria-hidden="true" className="flex-shrink-0 w-6 h-6 rounded border border-amber/30 bg-amber/10 flex items-center justify-center mt-0.5">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="2.5" fill="#f59e0b"/>
            <circle cx="6" cy="6" r="5" stroke="#f59e0b" strokeWidth="1" opacity="0.3"/>
          </svg>
        </div>
        <div>
          <p className="font-mono text-[10px] text-amber uppercase tracking-widest mb-1">Goal</p>
          <p className="font-body text-sm text-ink leading-relaxed">{goal}</p>
        </div>
      </div>

      {/* Planning phase */}
      {isPlanning && (
        <div
          role="status"
          aria-label="Agent is planning steps"
          className="flex items-center gap-4 p-4 rounded-xl border border-cyan/30 bg-cyan/5 mb-6"
        >
          <div aria-hidden="true" className="w-8 h-8 rounded-full border border-cyan/40 flex items-center justify-center flex-shrink-0">
            <div className="w-4 h-4 rounded-full border-2 border-cyan border-t-transparent animate-spin" />
          </div>
          <div>
            <p className="font-mono text-xs text-cyan mb-1">Decomposing goal into steps…</p>
            <ThinkingPulse label="Building execution plan" />
          </div>
        </div>
      )}

      {/* Steps timeline */}
      {steps.length > 0 && (
        <>
          <div className="flex items-center gap-3 mb-5">
            <h2
              id="timeline-heading"
              className="font-display font-700 text-sm text-ink uppercase tracking-widest"
            >
              Execution Plan
            </h2>
            <div aria-hidden="true" className="flex-1 h-px bg-rim" />
            <span className="font-mono text-[10px] text-ink-muted">
              {steps.filter(s => s.status === 'done').length}/{steps.length} done
            </span>
          </div>

          <ol
            aria-label="Agent execution steps"
            className="relative space-y-0"
          >
            {steps.map((step, i) => (
              <StepCard
                key={step.id}
                step={step}
                index={i}
                isLast={i === steps.length - 1}
              />
            ))}
          </ol>
        </>
      )}

      {/* Synthesizing phase */}
      {isSynthesizing && (
        <div
          role="status"
          aria-label="Agent is synthesizing final answer"
          className="flex items-center gap-4 p-4 rounded-xl border border-emerald/30 bg-emerald/5 mt-4"
        >
          <div aria-hidden="true" className="w-8 h-8 rounded-full border border-emerald/40 flex items-center justify-center flex-shrink-0">
            <div className="w-4 h-4 rounded-full border-2 border-emerald border-t-transparent animate-spin" />
          </div>
          <div>
            <p className="font-mono text-xs text-emerald mb-1">All steps complete — synthesizing…</p>
            <ThinkingPulse label="Generating final answer" />
          </div>
        </div>
      )}
    </section>
  )
}
