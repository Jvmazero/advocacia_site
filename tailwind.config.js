
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#0A0A0A',
          800: '#1A1A1A',
          700: '#2A2A2A',
        },
        accent: {
          DEFAULT: '#C4A35A',
          dark: '#8B6914',
          hover: '#A67C00',
          light: '#D4AF37',
        },
        light: {
          DEFAULT: '#FFFFFF',
          cream: '#F5F0E8',
          warm: '#FAF8F5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
