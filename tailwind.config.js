/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#02225A',
        blue: '#0A53C2',
        orange: '#F5860B',
        sky: '#A1D0F8',
        mist: '#F4F7FC',
        ink: '#02225A',
        slate: '#334155',
      },
      fontFamily: {
        display: ['Figtree', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1180px',
      },
    },
  },
  plugins: [],
}
