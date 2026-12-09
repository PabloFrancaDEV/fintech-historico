/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        fin: {
          bg: "#0a1020",
          surface: "#121a2c",
          raised: "#18233a",
          line: "#233048",
          muted: "#8b98b3",
          text: "#e6ebf5",
          brand: "#3b82f6",
          brandHover: "#2f6fe0",
          up: "#34d399",
          down: "#fb7185",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
