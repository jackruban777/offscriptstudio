/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F5EF',
        charcoal: '#242424',
        ink: '#1A1A1A',
        orange: '#FF6538',
        'orange-ink': '#C23F17',
        beige: '#E9E3D8',
        muted: '#6B6B6B',
        'muted-dark': '#A8A39A',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '1360px' },
      transitionTimingFunction: { studio: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
