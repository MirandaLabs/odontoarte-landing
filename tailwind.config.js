
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        tiffany: {
          DEFAULT: '#0ABAB5',
          light: '#2CDAD4',
          dark: '#008F8A',
        },
        rosegold: {
          DEFAULT: '#B76E79',
          light: '#D48F99',
          dark: '#9A535E',
        },
        gold: {
          start: '#D4AF37',
          end: '#B8860B',
        },
        charcoal: '#1A1A1A',
        clinical: {
          white: '#FFFFFF',
          light: '#F8F9FA',
          soft: '#F3F4F6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
        'gold-gradient-hover': 'linear-gradient(135deg, #E5C048 0%, #C9971C 100%)',
      }
    },
  },
  plugins: [],
}
