/** @type {import('tailwindcss').Config} */
const themeScale = {
  50: 'rgb(var(--t-50) / <alpha-value>)',
  100: 'rgb(var(--t-100) / <alpha-value>)',
  200: 'rgb(var(--t-200) / <alpha-value>)',
  300: 'rgb(var(--t-300) / <alpha-value>)',
  400: 'rgb(var(--t-400) / <alpha-value>)',
  500: 'rgb(var(--t-500) / <alpha-value>)',
  600: 'rgb(var(--t-600) / <alpha-value>)',
  700: 'rgb(var(--t-700) / <alpha-value>)',
  800: 'rgb(var(--t-800) / <alpha-value>)',
  900: 'rgb(var(--t-900) / <alpha-value>)',
  950: 'rgb(var(--t-950) / <alpha-value>)',
};

const accentScale = {
  50: 'rgb(var(--a-50) / <alpha-value>)',
  100: 'rgb(var(--a-100) / <alpha-value>)',
  200: 'rgb(var(--a-200) / <alpha-value>)',
  300: 'rgb(var(--a-300) / <alpha-value>)',
  400: 'rgb(var(--a-400) / <alpha-value>)',
  500: 'rgb(var(--a-500) / <alpha-value>)',
  600: 'rgb(var(--a-600) / <alpha-value>)',
  700: 'rgb(var(--a-700) / <alpha-value>)',
  800: 'rgb(var(--a-800) / <alpha-value>)',
  900: 'rgb(var(--a-900) / <alpha-value>)',
  950: 'rgb(var(--a-950) / <alpha-value>)',
};

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: themeScale,
        emerald: themeScale,
        teal: accentScale,
      },
      fontFamily: {
        sans: [
          'Cairo',
          'Sarabun',
          'Prompt',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        arabic: [
          'Cairo',
          'Amiri',
          'Tahoma',
          'sans-serif'
        ]
      }
    },
  },
  plugins: [],
}
