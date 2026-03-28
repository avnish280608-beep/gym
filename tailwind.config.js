/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF4500',
          dark: '#CC3700',
          light: '#FF6B2B',
        },
        charcoal: {
          DEFAULT: '#141416',
          dark: '#0D0D0F',
          light: '#1C1C1F',
          mid: '#181819',
        },
        surface: '#1A1A1D',
        'orange-electric': '#FF6B00',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Syne', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
