import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E2C97E',
          dark: '#9A7A30',
        },
        dark: {
          DEFAULT: '#090909',
          card: '#111111',
          border: '#1d1d1d',
          muted: '#222222',
        },
        cream: '#f4f1eb',
      },
    },
  },
  plugins: [],
} satisfies Config
