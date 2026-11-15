/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#142B45",
          navyDark: "#0B1929",
          navyLight: "#1E3E63",
          blue: "#2563EB",
          blueLight: "#3B82F6",
          blueDark: "#1D4ED8",
          bg: "#F5F7FA",
          surface: "#FFFFFF",
          text: "#182230",
          muted: "#667085",
          border: "#E7EBF0",
          borderDark: "#D0D7E2",
          accent: "#0284C7"
        }
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        heading: ["Manrope", "Inter", "sans-serif"],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(20, 43, 69, 0.05), 0 1px 2px rgba(20, 43, 69, 0.03)',
        'card': '0 4px 20px -2px rgba(20, 43, 69, 0.06), 0 2px 6px -1px rgba(20, 43, 69, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(20, 43, 69, 0.12), 0 4px 12px -2px rgba(20, 43, 69, 0.06)',
        'glow': '0 0 25px -5px rgba(37, 99, 235, 0.25)',
      }
    },
  },
  plugins: [],
}
