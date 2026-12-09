/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0C2A5B',
        blue: '#1B75BB',
        orange: '#F7941D',
        mist: '#F3F7FC',
        ink: '#0C2340',
        slate: '#64748B',
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -18px rgba(16, 43, 80, 0.45)',
        lift: '0 24px 60px -30px rgba(16, 43, 80, 0.55)',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}
