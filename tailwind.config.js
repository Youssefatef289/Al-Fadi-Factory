/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B5A2B', // Classic wood brown
        secondary: '#D2B48C', // Tan/Beige
        accent: '#D4A373', // Light wood
        dark: '#2C1E16', // Very dark brown
        light: '#FAFAFA', // Off-white clean background
      },
      fontFamily: {
        sans: ['Tajawal', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
