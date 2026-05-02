/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070908',
          900: '#0d0f0d',
          800: '#141714',
          700: '#1c201c',
          600: '#262a26',
          500: '#3a3f3a'
        },
        lime: {
          DEFAULT: '#c8f25a',
          soft: '#d8f87f',
          deep: '#a8d93a'
        }
      },
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(200, 242, 90, 0.45)'
      }
    }
  },
  plugins: []
}
