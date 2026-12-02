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
          primary: '#1D4eD8',
          dark: '#1E40AF',
          light: '#E0F2FE',
          sky: '#388DF8',
          accent: '#00B7AD',
          bg: '#F8FBFF',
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