/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./portfolio-website/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        "dark-bg": "#121314",
        "dark-text": "#f4f4f4",
        "dark-muted": "#b0b0b0",
        "dark-accent": "#4a9eff",
        "dark-border": "#2a2a2a",
        "dark-card": "#1a1b1c",
      },
    },
  },
  plugins: [],
}