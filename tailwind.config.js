/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0d6efd',
          dark: '#0056b3',
          light: '#3d8bfd',
        },
        secondary: {
          DEFAULT: '#dc3545',
          dark: '#b02a37',
          light: '#e4606d',
        },
        background: '#f8f9fa',
        text: {
          DEFAULT: '#343a40',
          light: '#6c757d',
          dark: '#212529',
        },
      },
    },
  },
  plugins: [],
}
