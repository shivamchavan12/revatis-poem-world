/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F4",
        blush: "#E4ECE6",
        rose: "#5E7C6E",
        gold: "#B88A44",
        espresso: "#1F2924",
        ivory: "#FFFFFF",
        paper: {
          DEFAULT: "#FAF8F4",
          warm: "#EEF2EC",
          card: "#FFFFFF",
          border: "#DDE4DA",
        },
        ink: {
          DEFAULT: "#1F2924",
          muted: "#4B5951",
          subtle: "#73827A",
        },
        accent: {
          DEFAULT: "#2D4A3E",
          hover: "#20372E",
          soft: "#E4ECE6",
        },
        ochre: {
          DEFAULT: "#B88A44",
          soft: "#F5EFE3",
        },
      },
      fontFamily: {
        serif: [
          '"Cormorant Garamond"',
          '"Playfair Display"',
          '"Tiro Devanagari Marathi"',
          '"Noto Serif Devanagari"',
          "Georgia",
          "serif",
        ],
        display: [
          '"Playfair Display"',
          '"Cormorant Garamond"',
          '"Tiro Devanagari Marathi"',
          "serif",
        ],
        sans: [
          '"Plus Jakarta Sans"',
          '"Noto Sans Devanagari"',
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        paper: "0 4px 20px rgba(31, 41, 36, 0.05), 0 1px 4px rgba(31, 41, 36, 0.04)",
        "paper-hover": "0 14px 36px rgba(31, 41, 36, 0.09), 0 4px 12px rgba(184, 138, 68, 0.12)",
      },
    },
  },
  plugins: [],
};
