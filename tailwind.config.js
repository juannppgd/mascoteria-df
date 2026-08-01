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
        dark: {
          bg: '#0f172a',
          card: 'rgba(255, 255, 255, 0.05)',
          primary: '#ffffff',
          secondary: '#cbd5e1',
          border: 'rgba(255, 255, 255, 0.1)'
        },
        light: {
          bg: '#f8fafc',
          card: 'rgba(0, 0, 0, 0.03)',
          primary: '#0f172a',
          secondary: '#64748b',
          border: 'rgba(0, 0, 0, 0.1)'
        }
      },
      screens: {
        'mobile-nav': '850px',
      }
    },
  },
  plugins: [],
}
