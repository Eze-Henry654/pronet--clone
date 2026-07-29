/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12172B",
        navy: {
          50: "#EEF1F8",
          100: "#D6DCEC",
          400: "#3E4C7A",
          600: "#243156",
          700: "#1B2542",
          900: "#12172B",
        },
        gold: {
          400: "#E8B054",
          500: "#D99B2B",
          600: "#B87F1E",
        },
        surface: "#FAFAF8",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
