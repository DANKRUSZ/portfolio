/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#18181b',
          dark: '#09090b',
          light: '#f4f4f5',
        },
        accent: {
          DEFAULT: '#10b981',
          dark: '#059669',
          light: '#d1fae5',
        },
        bg: {
          main: '#fafafa',
          card: '#ffffff',
        },
        text: {
          dark: '#18181b',
          medium: '#71717a',
          light: '#a1a1aa',
        },
        border: '#e4e4e7',
      },
      fontFamily: {
        serif: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}