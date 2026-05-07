/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#e50914', 
          hover: '#b20710',
        },
        dark: {
          DEFAULT: '#141414',
          lighter: '#1f1f1f',
        }
      }
    },
  },
  plugins: [],
}

