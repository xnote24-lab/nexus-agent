import { useState, useCallback, useRef } from 'react'
import {
  PLANNER_SYSTEM,
  EXECUTOR_SYSTEM,
  SYNTHESIZER_SYSTEM,
  buildPlannerPrompt,
  buildExecutorPrompt,
  buildSynthesizerPrompt,
} from '../utils/agentPrompts'
import {
  parsePlannerResponse,
  extractTextFromResponse,
  summarizeResult,
} from '../utils/parseAgentOutput'

// ─── Agent Status ─────────────────────────────────────────────────────────────
// idle | planning | executing | synthesizing | done | error

const MODEL = 'claude-sonnet-4-20250514'
const API_URL = 'https://api.anthropic.com/v1/messages'

const INITIAL_STATE = {
  status: 'idle',
  goal: '',
  steps: [],
  memory: [],       // { stepId, title, result, summary }
  finalAnswer: '',
  error: null,
  currentStepId: null,
}

/**
 * Core agentic loop hook.
 * Manages: Planning → Step Execution (with web_search) → Synthesis
 */
export function useAgent() {
  const [state, setState] = useState(INITIAL_STATE)
  const abortRef = useRef(null)
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

  // ─── Helper: call Anthropic API ──────────────────────────────────────────
  const callClaude = useCallback(async ({ system, userMessage, tools = [], signal }) => {
    const body = {
      model: MODEL,
      max_tokens: 2048,
      system,
      messages: [{ role: 'user', content: userMessage }],
    }

    if (tools.length > 0) body.tools = tools

    const response = await fetch(API_URL, {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      throw new Error(err?.error?.message ?? `API error ${response.status}`)
    }

    return response.json()
  }, [apiKey])

  // ─── Patch a specific step's fields ─────────────────────────────────────
  const patchStep = useCallback((id, patch) => {
    setState(prev => ({
      ...prev,
      steps: prev.steps.map(s => (s.id === id ? { ...s, ...patch } : s)),
    }))
  }, [])

  // ─── Main: Run the full agentic loop ─────────────────────────────────────
  const runAgent = useCallback(async (goal) => {
    if (!apiKey) {
      setState(prev => ({
        ...prev,
        status: 'error',
        error: 'Missing VITE_ANTHROPIC_API_KEY in .env.local',
      }))
      return
    }

    const controller = new AbortController()
    abortRef.current = controller

    setState({
      ...INITIAL_STATE,
      status: 'planning',
      goal,
    })

    try {
      // ── PHASE 1: Planning ──────────────────────────────────────────────
      const plannerData = await callClaude({
        system: PLANNER_SYSTEM,
        userMessage: buildPlannerPrompt(goal),
        signal: controller.signal,
      })

      const planText = extractTextFromResponse(plannerData)
      const steps = parsePlannerResponse(planText)

      setState(prev => ({ ...prev, status: 'executing', steps }))

      // ── PHASE 2: Execute each step ────────────────────────────────────
      const memory = []

      for (const step of steps) {
        if (controller.signal.aborted) break

        // Mark this step as running
        setState(prev => ({
          ...prev,
          currentStepId: step.id,
          steps: prev.steps.map(s =>
            s.id === step.id ? { ...s, status: 'running' } : s
          ),
        }))

        const tools = step.action === 'search'
          ? [{ type: 'web_search_20250305', name: 'web_search' }]
          : []

        const executorData = await callClaude({
          system: EXECUTOR_SYSTEM,
          userMessage: buildExecutorPrompt(step, memory),
          tools,
          signal: controller.signal,
        })

        const result = extractTextFromResponse(executorData)
        const summary = summarizeResult(result)

        memory.push({ stepId: step.id, title: step.title, result, summary })

        // Mark step done and store result
        setState(prev => ({
          ...prev,
          memory: [...memory],
          steps: prev.steps.map(s =>
            s.id === step.id ? { ...s, status: 'done', result } : s
          ),
        }))
      }

      // ── PHASE 3: Synthesis ────────────────────────────────────────────
      if (!controller.signal.aborted) {
        setState(prev => ({ ...prev, status: 'synthesizing', currentStepId: null }))

        const synthData = await callClaude({
          system: SYNTHESIZER_SYSTEM,
          userMessage: buildSynthesizerPrompt(goal, memory),
          signal: controller.signal,
        })

        const finalAnswer = extractTextFromResponse(synthData)

        setState(prev => ({ ...prev, status: 'done', finalAnswer }))
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        setState(prev => ({ ...prev, status: 'idle', error: 'Agent stopped.' }))
      } else {
        console.error('[NEXUS] Agent error:', err)
        setState(prev => ({
          ...prev,
          status: 'error',
          error: err.message ?? 'Unknown error occurred.',
        }))
      }
    }
  }, [callClaude, apiKey])

  // ─── Stop the agent mid-run ──────────────────────────────────────────────
  const stopAgent = useCallback(() => {
    abortRef.current?.abort()
  }, [])

  // ─── Reset to initial state ──────────────────────────────────────────────
  const resetAgent = useCallback(() => {
    abortRef.current?.abort()
    setState(INITIAL_STATE)
  }, [])

  return {
    ...state,
    runAgent,
    stopAgent,
    resetAgent,
    isLoading: ['planning', 'executing', 'synthesizing'].includes(state.status),
  }
}
