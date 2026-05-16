# NEXUS — Autonomous AI Research Agent

A production-grade agentic AI built with **Vite + React + Tailwind CSS**, powered by Claude's API.

## What is NEXUS?

NEXUS demonstrates a complete **agentic loop**:

```
User Goal
    ↓
① PLAN    — Claude decomposes the goal into 3–5 concrete steps
    ↓
② EXECUTE — Each step runs autonomously (with web search tool access)
    ↓
③ REFLECT — Results accumulate into agent memory
    ↓
④ SYNTHESIZE — Claude produces a final comprehensive answer
    ↓
Result
```

## Project Structure

```
nexus-agent/
├── src/
│   ├── components/
│   │   ├── AgentHeader.jsx      # Fixed header with branding + live status
│   │   ├── GoalInput.jsx        # Goal entry form with examples
│   │   ├── AgentTimeline.jsx    # Orchestrates step rendering
│   │   ├── StepCard.jsx         # Individual step with status, result
│   │   ├── ThinkingPulse.jsx    # Animated loading indicator
│   │   ├── ResultPanel.jsx      # Markdown-rendered final answer
│   │   ├── StatusBar.jsx        # Fixed bottom progress bar
│   │   └── ErrorBanner.jsx      # Accessible error display
│   ├── hooks/
│   │   ├── useAgent.js          # 🔑 Core agentic loop (Plan→Execute→Synthesize)
│   │   └── useScrollToBottom.js # Auto-scroll utility
│   ├── utils/
│   │   ├── agentPrompts.js      # Prompt templates for each agent phase
│   │   └── parseAgentOutput.js  # Response parsing + action type maps
│   ├── App.jsx                  # Root component — orchestrates everything
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind + custom animations + grid bg
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up API key
```bash
cp .env.example .env.local
# Edit .env.local and add your key:
# VITE_ANTHROPIC_API_KEY=sk-ant-...
```
Get your key at: https://console.anthropic.com

### 3. Run dev server
```bash
npm run dev
```

## Agentic Architecture

### `useAgent.js` — The Core Loop

The heart of the app. Three phases:

| Phase | API Call | System Prompt | Output |
|-------|----------|---------------|--------|
| Plan  | 1 call | `PLANNER_SYSTEM` | JSON array of steps |
| Execute | N calls (1 per step) | `EXECUTOR_SYSTEM` + optional `web_search` tool | Step results |
| Synthesize | 1 call | `SYNTHESIZER_SYSTEM` | Final markdown answer |

### Memory System

Each completed step adds to `memory[]`:
```js
{ stepId, title, result, summary }
```
This context is injected into subsequent executor calls, enabling true sequential reasoning.

### Tool Use

Steps with `action: "search"` automatically get the `web_search_20250305` tool, allowing the agent to retrieve real-time web data.

## ARIA Accessibility

- `role="banner"` on header, `role="main"` on content
- `aria-live="polite"` on timeline and status regions
- `aria-live="assertive"` on error banner
- `role="progressbar"` with `aria-valuenow` on status bar
- `role="status"` on loading indicators
- `role="list"` / `role="listitem"` on step timeline
- `role="alert"` on errors
- Skip-to-main link for keyboard users
- All interactive elements have `aria-label` or visible text
- `focus-visible` styling for keyboard navigation

## Design System

- **Fonts**: Syne (display) + IBM Plex Mono (code/status) + DM Sans (body)
- **Colors**: `void` background, `amber` accent, `cyan` for search, `emerald` for success
- **Motion**: Staggered step reveal, shimmer progress, dot-bounce loader
- **Background**: CSS grid pattern + ambient glow blobs

## Build for Production
```bash
npm run build
npm run preview
```

---

Built with ❤️ using Claude claude-sonnet-4-20250514
