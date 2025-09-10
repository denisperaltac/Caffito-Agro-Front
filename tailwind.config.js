/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brown: {
          50: "#fdf8f6",
          100: "#f2e8e5",
          200: "#eaddd7",
          300: "#e0cec7",
          400: "#d2bab0",
          500: "#582c16", // tu color principal
          600: "#4a2513",
          700: "#3e2010",
          800: "#331b0d",
          900: "#29170b",
        },
      },
    },
  },
  plugins: [],
};
