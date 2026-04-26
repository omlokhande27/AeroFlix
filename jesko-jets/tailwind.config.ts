import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void:    '#050505',
        obsidian:'#0a0a0a',
        smoke:   '#1a1a1a',
        ash:     '#2e2e2e',
        silver:  '#8a8a8a',
        pearl:   '#e8e4de',
        ivory:   '#f5f0e8',
        gold:    '#c9a96e',
        'gold-dim': '#8a6f3e',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
      },
      letterSpacing: {
        'ultra': '0.3em',
        'wide':  '0.15em',
      },
    },
  },
  plugins: [],
}

export default config
