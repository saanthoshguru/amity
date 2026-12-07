/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        navy: { 700: '#174e84', 800: '#103d6c', 900: '#0b2c50', 950: '#071c34' },
        gold: { 200: '#edd9a0', 500: '#c18d16', 600: '#b47a05' },
        cream: '#f8f7f3',
        ink: '#1c2833',
        line: '#e4e4de',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(26px)' }, '100%': { opacity: '1', transform: 'none' } },
        'slow-zoom': { '0%': { transform: 'scale(1.1)' }, '100%': { transform: 'scale(1)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-22px)' } },
        'pulse-ring': {
          '0%,100%': { boxShadow: '0 0 0 6px rgba(193,141,22,.16)' },
          '50%': { boxShadow: '0 0 0 16px rgba(193,141,22,.05)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .9s cubic-bezier(.2,.7,.2,1) both',
        'slow-zoom': 'slow-zoom 22s ease-out forwards',
        marquee: 'marquee 40s linear infinite',
        float: 'float 8s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};