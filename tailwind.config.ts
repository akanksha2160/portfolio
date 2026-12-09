import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#FBF7F1', 2: '#F4EDE2', 3: '#EBE1D2' },
        ink: { DEFAULT: '#1F1A17', soft: '#5C534C', faint: '#8F857C' },
        line: '#E5DBCC',
        berry: { DEFAULT: '#8C2F39', deep: '#6E222B', soft: '#F5E4E1' },
        sage: { DEFAULT: '#4F6F52', soft: '#E6EDE2' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(31,26,23,0.04), 0 8px 24px -12px rgba(31,26,23,0.12)',
        lift: '0 2px 4px rgba(31,26,23,0.05), 0 22px 40px -18px rgba(110,34,43,0.28)',
      },
      keyframes: {
        'rise': {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop': {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'draw': {
          '0%': { strokeDashoffset: '1' },
          '100%': { strokeDashoffset: '0' },
        },
        'wave': {
          '0%, 60%, 100%': { transform: 'rotate(0deg)' },
          '10%, 30%': { transform: 'rotate(14deg)' },
          '20%': { transform: 'rotate(-8deg)' },
          '40%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(10deg)' },
        },
        'drift': {
          '0%, 100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(6px,-8px)' },
        },
        'pulse-dot': {
          '0%': { boxShadow: '0 0 0 0 rgba(79,111,82,0.55)' },
          '70%': { boxShadow: '0 0 0 8px rgba(79,111,82,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(79,111,82,0)' },
        },
      },
      animation: {
        rise: 'rise 0.8s cubic-bezier(0.22,1,0.36,1) both',
        pop: 'pop 1s cubic-bezier(0.22,1,0.36,1) both',
        draw: 'draw 1s ease-in-out 0.7s both',
        wave: 'wave 2.4s ease-in-out 1s 2',
        drift: 'drift 7s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2s infinite',
      },
    },
  },
  plugins: [],
}
export default config
