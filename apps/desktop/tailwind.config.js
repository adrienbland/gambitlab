/** @type {import('tailwindcss').Config} */
// GambitLab charter (2026-12-04): ink, ivory and red. The app's classes keep their Tailwind names
// (zinc, amber, red...) and get the charter's colours here, so the whole app follows from one place.
export default {
  // A finger leaves the "hover" where it tapped: the next question then showed an answer as if chosen
  future: { hoverOnlyWhenSupported: true },
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Ivory for text instead of pure white
        white: "#F2EDE3",
        // Neutral ink greys (backgrounds, borders) and warm ivory greys (secondary text)
        zinc: {
          50: "#F7F3EC",
          100: "#ECE7DD",
          200: "#DDD8CF",
          300: "#C9C4BC",
          400: "#B5B0A8",
          500: "#8E8A84",
          600: "#5C5A58",
          700: "#3A3A40",
          800: "#26262B",
          900: "#17171A",
          950: "#0E0E10",
        },
        // The brand: red (was amber)
        amber: {
          50: "#FDECEE",
          100: "#FBD5DA",
          200: "#F7B3BC",
          300: "#F49AA5",
          400: "#F0707F",
          500: "#D7263D",
          600: "#B01E32",
          700: "#8C1828",
          800: "#6B1621",
          900: "#4A0F17",
          950: "#2A0E12",
        },
        // Errors, losses, danger: burnt orange, so they never read as the brand red
        red: {
          50: "#FDF0E7",
          100: "#FBDCC7",
          200: "#F7C29E",
          300: "#F3A774",
          400: "#EE8A3A",
          500: "#C4581E",
          600: "#A8471A",
          700: "#7A3414",
          800: "#5A2810",
          900: "#3A1A0C",
          950: "#24100A",
        },
        // Losses: a true red, apart from the brand red
        loss: {
          300: "#FF9A93",
          400: "#FF5F57",
          500: "#E8302A",
          600: "#C41F1A",
        },
        // Wins, best moves: sage green
        emerald: {
          200: "#BFE6D3",
          300: "#A7DDC4",
          400: "#7CCBA8",
          500: "#4FA884",
          600: "#3C8A6A",
          700: "#2E6B52",
          900: "#163828",
          950: "#0C2018",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Archivo", "Arial Black", "sans-serif"],
      },
    },
  },
  plugins: [],
};
