/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,html,css}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Noto Sans', 'Roboto', 'system-ui', 'sans-serif', 'monospace']
      },
      colors: {
        night: '#0B1020',
        surface: '#141B33',
        card: '#1B2442',
        skyPop: '#38BDF8',
        goldStar: '#FBBF24',
        mintPop: '#34D399',
        violetPop: '#A78BFA',
        coralPop: '#FB7185'
      }
    }
  },
  plugins: []
};
