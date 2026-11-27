/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chocolate: '#45151B',
        mauvelous: '#EA9DAE',
        caramel: '#FBDE9C',
        royalOrange: '#F99256',
        bittersweet: '#C74E51',
        creamyBg: '#FFF9F6',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
