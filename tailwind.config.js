/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './pages/**/*.{js,ts,jsx,tsx,mdx}',
      './components/**/*.{js,ts,jsx,tsx,mdx}',
      './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
      extend: {
        colors: {
          primary: '#5a7c3e',
          'primary-dark': '#4a6532',
          'primary-light': '#e8f0e3',
          'bg-main': '#f8faf9',
          'bg-card': '#ffffff',
          'text-dark': '#1a1a1a',
          'text-medium': '#666666',
          'text-light': '#999999',
          border: '#e5e7eb',
          accent: '#4299e1',
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
        },
      },
    },
    plugins: [],
  }