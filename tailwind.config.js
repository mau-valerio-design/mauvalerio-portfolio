/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111110',
        paper: '#FDFCFA',
        stone: '#6B6862',
        line: '#A2A09C',
        marker: '#FFC700',
        'void': '#0a0a0a',
      },
      fontFamily: {
        display: ['"Crimson Text"', 'serif'],
        sans: ['"Cal Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        inter: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
