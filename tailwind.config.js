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
        'subtle': '0 1px 2px rgba(20, 43, 69, 0.04), 0 1px 1px rgba(20, 43, 69, 0.02), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
        'card': '0 1px 2px rgba(20, 43, 69, 0.03), 0 4px 16px -2px rgba(20, 43, 69, 0.06), 0 12px 24px -4px rgba(20, 43, 69, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
        'card-hover': '0 2px 4px rgba(20, 43, 69, 0.04), 0 12px 28px -4px rgba(20, 43, 69, 0.12), 0 20px 36px -6px rgba(20, 43, 69, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 1)',
        'glow': '0 0 25px -5px rgba(37, 99, 235, 0.25)',
        'skeuo-card': '0 1px 2px rgba(20, 43, 69, 0.03), 0 4px 16px -2px rgba(20, 43, 69, 0.06), 0 12px 24px -4px rgba(20, 43, 69, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
        'skeuo-card-hover': '0 2px 4px rgba(20, 43, 69, 0.04), 0 12px 28px -4px rgba(20, 43, 69, 0.12), 0 20px 36px -6px rgba(20, 43, 69, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 1)',
        'skeuo-btn-navy': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 1px 2px 0 rgba(20, 43, 69, 0.18), 0 3px 6px -1px rgba(20, 43, 69, 0.2)',
        'skeuo-btn-navy-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.3), 0 2px 4px 0 rgba(20, 43, 69, 0.2), 0 6px 14px -2px rgba(20, 43, 69, 0.28)',
        'skeuo-btn-navy-active': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.35), inset 0 1px 1px 0 rgba(0, 0, 0, 0.2), 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'skeuo-btn-blue': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.28), 0 1px 2px 0 rgba(29, 78, 216, 0.2), 0 3px 8px -1px rgba(37, 99, 235, 0.3)',
        'skeuo-btn-blue-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.38), 0 2px 4px 0 rgba(29, 78, 216, 0.24), 0 6px 16px -2px rgba(37, 99, 235, 0.4)',
        'skeuo-btn-blue-active': 'inset 0 2px 4px 0 rgba(11, 25, 41, 0.38), inset 0 1px 1px 0 rgba(0, 0, 0, 0.2), 0 1px 0 0 rgba(255, 255, 255, 0.15)',
        'skeuo-btn-light': 'inset 0 1px 0 0 rgba(255, 255, 255, 1), 0 1px 2px 0 rgba(20, 43, 69, 0.06), 0 2px 4px -1px rgba(20, 43, 69, 0.04)',
        'skeuo-btn-light-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 1), 0 2px 4px 0 rgba(20, 43, 69, 0.08), 0 5px 12px -2px rgba(20, 43, 69, 0.08)',
        'skeuo-btn-light-active': 'inset 0 2px 4px 0 rgba(20, 43, 69, 0.08), inset 0 1px 1px 0 rgba(20, 43, 69, 0.05), 0 1px 0 0 rgba(255, 255, 255, 0.8)',
        'skeuo-input': 'inset 0 1.5px 3px 0 rgba(20, 43, 69, 0.06), inset 0 1px 1px 0 rgba(20, 43, 69, 0.04), 0 1px 0 0 rgba(255, 255, 255, 0.9)',
        'skeuo-input-focus': 'inset 0 1px 2px 0 rgba(37, 99, 235, 0.08), 0 0 0 3px rgba(37, 99, 235, 0.14), 0 1px 0 0 #ffffff',
        'skeuo-well': 'inset 0 2px 4px 0 rgba(20, 43, 69, 0.06), inset 0 1px 2px 0 rgba(20, 43, 69, 0.04), 0 1px 0 0 rgba(255, 255, 255, 0.85)',
        'skeuo-embossed': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.9), 0 1px 2px 0 rgba(20, 43, 69, 0.05)',
        'skeuo-modal': '0 24px 48px -12px rgba(11, 25, 41, 0.28), 0 8px 16px -4px rgba(20, 43, 69, 0.12), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
      }
    },
  },
  plugins: [],
}
