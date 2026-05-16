// ─── Parse structured responses from Claude ─────────────────────────────────

/**
 * Parse the planning phase JSON response
 * @param {string} text - Raw text from Claude
 * @returns {Array} Parsed steps array
 */
export function parsePlannerResponse(text) {
  try {
    // Strip any accidental markdown fences
    const cleaned = text
      .replace(/```json\s*/gi, '')
      .replace(/```\s*/gi, '')
      .trim()

    const parsed = JSON.parse(cleaned)

    if (!Array.isArray(parsed)) throw new Error('Expected array')

    return parsed.map((step, i) => ({
      id: step.id ?? i + 1,
      title: step.title ?? `Step ${i + 1}`,
      action: step.action ?? 'search',
      query: step.query ?? '',
      status: 'pending', // pending | running | done | error
      result: null,
    }))
  } catch (err) {
    console.error('[NEXUS] Failed to parse planner response:', err)
    throw new Error('Agent failed to produce a valid plan. Please try again.')
  }
}

/**
 * Extract text content from an Anthropic API response
 * @param {Object} data - API response object
 * @returns {string} Combined text content
 */
export function extractTextFromResponse(data) {
  if (!data?.content) return ''

  return data.content
    .filter(block => block.type === 'text')
    .map(block => block.text)
    .join('\n')
    .trim()
}

/**
 * Build a short summary (first 150 chars) of a step result for memory
 * @param {string} result
 * @returns {string}
 */
export function summarizeResult(result) {
  if (!result) return ''
  const lines = result.split('\n').filter(Boolean)
  const first = lines[0] ?? ''
  return first.length > 150 ? first.slice(0, 147) + '...' : first
}

/**
 * Map action type to a display label
 */
export const ACTION_LABELS = {
  search: 'Web Research',
  analyze: 'Analysis',
  synthesize: 'Synthesis',
}

/**
 * Map action type to a color token
 */
export const ACTION_COLORS = {
  search: 'cyan',
  analyze: 'amber',
  synthesize: 'emerald',
}
