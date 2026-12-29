/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#0f1013',
        surface: '#181a1f',
        line: '#272a32',
        muted: '#9a9ea8',
        accent: '#fbbf24',
      },
      maxWidth: { content: '1040px' },
    },
  },
  plugins: [],
};
