import { useRef, useEffect } from 'react'
import { useAgent } from './hooks/useAgent'
import { useScrollToBottom } from './hooks/useScrollToBottom'
import AgentHeader from './components/AgentHeader'
import GoalInput from './components/GoalInput'
import AgentTimeline from './components/AgentTimeline'
import ResultPanel from './components/ResultPanel'
import StatusBar from './components/StatusBar'
import ErrorBanner from './components/ErrorBanner'

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const {
    status,
    goal,
    steps,
    memory,
    finalAnswer,
    error,
    currentStepId,
    isLoading,
    runAgent,
    stopAgent,
    resetAgent,
  } = useAgent()

  const doneSteps = steps.filter(s => s.status === 'done').length
  const bottomRef = useScrollToBottom([steps, finalAnswer, status])

  // Announce page title changes for screen readers
  useEffect(() => {
    const titles = {
      idle: 'NEXUS · Autonomous Agent',
      planning: 'NEXUS · Planning…',
      executing: 'NEXUS · Executing…',
      synthesizing: 'NEXUS · Synthesizing…',
      done: 'NEXUS · Complete',
      error: 'NEXUS · Error',
    }
    document.title = titles[status] ?? 'NEXUS'
  }, [status])

  const showInput = status === 'idle'
  const showTimeline = ['planning', 'executing', 'synthesizing'].includes(status) || (status === 'done' && steps.length > 0)
  const showResult = status === 'done' && finalAnswer

  return (
    <>
      {/* Skip to main content for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-amber focus:text-void focus:px-4 focus:py-2 focus:rounded focus:font-mono focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Grid + noise background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 grid-bg pointer-events-none"
      />

      {/* Ambient glow blobs */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-amber/[0.03] blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-cyan/[0.04] blur-3xl" />
      </div>

      {/* Header */}
      <AgentHeader status={status} onReset={resetAgent} />

      {/* Main content */}
      <main
        id="main-content"
        className="relative min-h-screen pt-20 pb-20 px-4"
      >
        <div className="max-w-3xl mx-auto py-12 space-y-10">

          {/* Home / Goal Input */}
          {showInput && (
            <GoalInput onSubmit={runAgent} isLoading={isLoading} />
          )}

          {/* Error banner */}
          {error && (
            <ErrorBanner message={error} onDismiss={resetAgent} />
          )}

          {/* Execution timeline */}
          {showTimeline && (
            <AgentTimeline
              status={status}
              goal={goal}
              steps={steps}
              isLoading={isLoading}
            />
          )}

          {/* Final answer */}
          {showResult && (
            <ResultPanel
              answer={finalAnswer}
              goal={goal}
              stepCount={steps.length}
              onReset={resetAgent}
            />
          )}

          {/* Scroll anchor */}
          <div ref={bottomRef} aria-hidden="true" />
        </div>
      </main>

      {/* Bottom status bar */}
      <StatusBar
        status={status}
        currentStepId={currentStepId}
        totalSteps={steps.length}
        doneSteps={doneSteps}
        onStop={stopAgent}
      />
    </>
  )
}
