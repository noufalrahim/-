/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cinzel", "serif"],
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        arabic: ["Amiri", "Noto Naskh Arabic", "serif"],
      },
      colors: {
        ivory: "#f6f0e4",
        cream: "#efe6d4",
        emerald: "#234538",
        sage: "#6d7f72",
        gold: "#b8944a",
        charcoal: "#2c2a26",
      },
    },
  },
  plugins: [],
};
