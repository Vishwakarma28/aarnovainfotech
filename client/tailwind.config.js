/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e3a8a', // Dark blue from image (approx)
        secondary: '#3b82f6', // Lighter blue
        accent: '#facc15', // Yellow/Gold from image (approx)
      }
    },
  },
  plugins: [],
}
