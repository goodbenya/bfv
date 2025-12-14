/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e6eef5',
          100: '#ccdde8',
          200: '#99bbd1',
          300: '#6699ba',
          400: '#3377a3',
          500: '#0A1929',
          600: '#081424',
          700: '#060f1b',
          800: '#040a12',
          900: '#020509',
        },
        teal: {
          50: '#f0fcfa',
          100: '#d9f7f1',
          200: '#b3efe3',
          300: '#8de7d5',
          400: '#6DD5C3',
          500: '#5bbfaf',
          600: '#49a08f',
          700: '#37806f',
          800: '#25604f',
          900: '#13402f',
        },
        beige: {
          50: '#fefdfb',
          100: '#fdfaf7',
          200: '#fbf5ef',
          300: '#f9f0e7',
          400: '#F5E6D3',
          500: '#f0dcc0',
          600: '#e6c99d',
          700: '#dcb67a',
          800: '#d2a357',
          900: '#c89034',
        },
      },
      fontFamily: {
        'display': ['Georgia', 'serif'],
        'script': ['Brush Script MT', 'cursive'],
      },
    },
  },
  plugins: [],
}
