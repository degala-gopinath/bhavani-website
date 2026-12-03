/*
 * Tailwind CSS configuration.
 * Brand colours are sampled from the selected Bhavani horizontal monogram logo and the Drive posters
 * (provisional until final branding approval). The same values are CSS variables in src/styles/index.css.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        berry: {DEFAULT: '#94033a', deep: '#5d001f', rose: '#c4215a'}, // logo magenta
        gold: {DEFAULT: '#e7a92b', deep: '#8a5a0b'}, // logo ribbon gold
        cream: '#fdf6ec', // poster background
        blush: '#f7e8de',
        ink: '#2a1a20'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', '"Noto Sans Telugu"', 'sans-serif']
      }
    }
  },
  plugins: []
};
