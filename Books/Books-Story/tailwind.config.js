/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#60A5FA', // Blue 400
          DEFAULT: '#3B82F6', // Blue 500
          dark: '#2563EB', // Blue 600
        },
        secondary: '#0EA5E9', // Sky 500
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

