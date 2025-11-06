/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#1a1d29',
        'dark-card': '#252836',
        'dark-sidebar': '#1f2937',
      }
    },
  },
  plugins: [],
}
