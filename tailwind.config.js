/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blink: {
          DEFAULT: '#0c831f',
          dark: '#0a6e1a',
          darker: '#086015',
          light: '#1aa83a',
          lighter: '#e8f5e9',
        },
        accent: {
          DEFAULT: '#ffb800',
          light: '#fff7e0',
        },
        danger: '#e14b3a',
        cream: '#f7f7f7',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 14px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
};
