/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./u/tools/index.html", "./admin/index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17212b",
        mist: "#f4f7fb",
        brand: {
          50: "#eef7ff",
          100: "#d9edff",
          500: "#2488e8",
          600: "#176fca",
          700: "#155aa0"
        }
      },
      boxShadow: {
        card: "0 8px 30px rgba(23, 33, 43, 0.07)"
      }
    }
  },
  plugins: []
};
