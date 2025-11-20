/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'mono': ['"Share Tech Mono"', 'monospace'],
        'sans': ['"Share Tech Mono"', 'monospace'],
      },
      colors: {
        cyan: {
          500: '#00f3ff',
        },
        green: {
          500: '#00ff41',
        },
        fuchsia: {
          500: '#d946ef',
          600: '#c026d3',
        },
        yellow: {
          400: '#facc15',
          500: '#eab308',
        }
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 4s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
};