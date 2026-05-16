/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        void: '#08080f',
        panel: '#0f0f1a',
        surface: '#161625',
        rim: '#1e1e35',
        amber: {
          DEFAULT: '#f59e0b',
          dim: '#92610a',
          glow: 'rgba(245,158,11,0.12)',
        },
        cyan: {
          DEFAULT: '#22d3ee',
          dim: '#164e63',
          glow: 'rgba(34,211,238,0.12)',
        },
        emerald: {
          DEFAULT: '#10b981',
          glow: 'rgba(16,185,129,0.12)',
        },
        rose: {
          DEFAULT: '#f43f5e',
          glow: 'rgba(244,63,94,0.12)',
        },
        ink: {
          DEFAULT: '#e2e8f0',
          muted: '#64748b',
          faint: '#334155',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'slide-right': 'slideRight 0.3s ease forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        blink: 'blink 1s step-end infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideRight: { from: { opacity: 0, transform: 'translateX(-8px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 8px rgba(245,158,11,0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(245,158,11,0.6)' },
        },
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
      },
      boxShadow: {
        'glow-amber': '0 0 20px rgba(245,158,11,0.25)',
        'glow-cyan': '0 0 20px rgba(34,211,238,0.25)',
        'glow-emerald': '0 0 20px rgba(16,185,129,0.25)',
      },
    },
  },
  plugins: [],
}
