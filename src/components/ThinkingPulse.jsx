// ─── ThinkingPulse ───────────────────────────────────────────────────────────
// Animated "agent is thinking" indicator with ARIA live region

/**
 * @param {{ label?: string }} props
 */
export default function ThinkingPulse({ label = 'Processing…' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="flex items-center gap-3 py-2"
    >
      {/* Dot wave */}
      <div aria-hidden="true" className="flex items-center gap-1">
        {[0, 1, 2, 3].map(i => (
          <span
            key={i}
            className="w-1 h-1 rounded-full bg-amber"
            style={{
              animation: `dotBounce 1.2s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}
      </div>

      <span className="font-mono text-xs text-ink-muted">{label}</span>

      <style>{`
        @keyframes dotBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40%            { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
