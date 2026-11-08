/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        vet: {
          primary: '#16856B',
          dark: '#105B4D',
          light: '#E8F5EF',
          bg: '#F7F9F7',
          white: '#FFFFFF',
          text: '#202B27',
          muted: '#6B7771',
          border: '#E4EAE6',
          warning: '#E9A23B',
          error: '#D9534F',
        }
      }
    },
  },
  plugins: [],
}