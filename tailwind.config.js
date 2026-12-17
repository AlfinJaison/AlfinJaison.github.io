/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        // Aurora palette: deep night base with teal / violet / sky light.
        night: {
          950: '#05070f',
          900: '#080c1a',
          800: '#0e1426',
          700: '#161e36',
        },
        aurora: {
          teal: '#2dd4bf',
          sky: '#38bdf8',
          violet: '#a78bfa',
          pink: '#f472b6',
        },
        ink: {
          50: '#f5f7ff',
          200: '#c9d1e6',
          400: '#8a95b3',
          500: '#66708d',
        },
      },
      fontFamily: {
        display: ['Jura', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        content: '72rem',
      },
      keyframes: {
        'aurora-drift': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(6%,-4%,0) scale(1.08)' },
          '66%': { transform: 'translate3d(-5%,5%,0) scale(0.95)' },
        },
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.8)' },
        },
      },
      animation: {
        'aurora-drift': 'aurora-drift 22s ease-in-out infinite',
        'aurora-drift-slow': 'aurora-drift 30s ease-in-out infinite reverse',
        'gradient-pan': 'gradient-pan 8s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
      transitionTimingFunction: {
        aurora: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
