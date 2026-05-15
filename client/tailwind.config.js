/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#111111',
        primary: '#FF6B35',
        'primary-hover': '#e85c2c',
        accent: '#3B82F6',
        'accent-hover': '#2563eb',
        text: {
          primary: '#ffffff',
          secondary: '#a1a1aa',
        },
        border: '#27272a'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Instrument Serif', 'serif'],
      }
    },
  },
  plugins: [],
}
