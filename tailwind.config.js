/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        paper: '#F2FAFC',
        paperDark: '#E3F4F8',
        ink: '#0C1A24',
        inkMuted: '#3E5666',
        cobalt: '#0E7490',
        tangerine: '#6FC8DA',
        limePulse: '#5EDBB1',
        sageMain: '#FAF8F4',
        sageAlt: '#EFECE4',
        surfaceWhite: '#FFFFFF',
        charcoal: '#14222B',
        charcoalCard: '#1E323F',
        sageBorder: '#DDD7CA',
        sageAccent: '#EAE4D7',
      },
    },
  },
  plugins: [],
};
