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
          // Exact SS Technology Brand Palette
          bg: "#F8F7F4", // Primary Background (off-white)
          bgSecondary: "#E9E5DE", // Secondary Background (warm grey)
          text: "#292725", // Primary Text (graphite)
          textMuted: "#6B645C", // Graphite secondary
          accent: "#B96840", // Accent (burnt orange)
          accentHover: "#A55732", // Darker burnt orange for hover
          accentLight: "#F5ECE6", // Light burnt orange wash
          neutral: "#A69B8D", // Secondary Neutral (warm stone)
          border: "#D8D2C9", // Subtle warm stone border
          borderDark: "#A69B8D", // Warm stone
          surface: "#FFFFFF", // Card surface (pure white)
          muted: "#736B63", // Secondary details / muted graphite

          // Graphite shades for typography & skeuomorphic depth
          graphite: "#292725",
          graphiteDark: "#1E1D1B",
          graphiteLight: "#3D3935",
          stone: "#A69B8D",
          stoneLight: "#E9E5DE",

          // Compatibility aliases redirecting any legacy tokens to the new palette (no blues)
          navy: "#292725",
          navyDark: "#1E1D1B",
          navyLight: "#3D3935",
          blue: "#B96840",
          blueLight: "#C77953",
          blueDark: "#A55732",
        }
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        heading: ["Manrope", "Inter", "sans-serif"],
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(41, 39, 37, 0.04), 0 1px 1px rgba(41, 39, 37, 0.02), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
        'card': '0 1px 2px rgba(41, 39, 37, 0.03), 0 4px 16px -2px rgba(41, 39, 37, 0.06), 0 12px 24px -4px rgba(41, 39, 37, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
        'card-hover': '0 2px 4px rgba(41, 39, 37, 0.04), 0 12px 28px -4px rgba(41, 39, 37, 0.10), 0 20px 36px -6px rgba(41, 39, 37, 0.05), inset 0 1px 0 0 rgba(255, 255, 255, 1)',
        'glow': '0 0 25px -5px rgba(185, 104, 64, 0.25)',
        'skeuo-card': '0 1px 2px rgba(41, 39, 37, 0.03), 0 4px 16px -2px rgba(41, 39, 37, 0.06), 0 12px 24px -4px rgba(41, 39, 37, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
        'skeuo-card-hover': '0 2px 4px rgba(41, 39, 37, 0.04), 0 12px 28px -4px rgba(41, 39, 37, 0.10), 0 20px 36px -6px rgba(41, 39, 37, 0.05), inset 0 1px 0 0 rgba(255, 255, 255, 1)',
        'skeuo-btn-orange': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.28), 0 1px 2px 0 rgba(165, 87, 50, 0.25), 0 3px 8px -1px rgba(185, 104, 64, 0.35)',
        'skeuo-btn-orange-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.38), 0 2px 4px 0 rgba(165, 87, 50, 0.30), 0 6px 16px -2px rgba(185, 104, 64, 0.45)',
        'skeuo-btn-orange-active': 'inset 0 2px 4px 0 rgba(41, 39, 37, 0.38), inset 0 1px 1px 0 rgba(0, 0, 0, 0.2), 0 1px 0 0 rgba(255, 255, 255, 0.15)',
        'skeuo-btn-primary': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 1px 2px 0 rgba(41, 39, 37, 0.18), 0 3px 6px -1px rgba(41, 39, 37, 0.2)',
        'skeuo-btn-primary-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.3), 0 2px 4px 0 rgba(41, 39, 37, 0.2), 0 6px 14px -2px rgba(41, 39, 37, 0.28)',
        'skeuo-btn-primary-active': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.35), inset 0 1px 1px 0 rgba(0, 0, 0, 0.2), 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'skeuo-btn-navy': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 1px 2px 0 rgba(41, 39, 37, 0.18), 0 3px 6px -1px rgba(41, 39, 37, 0.2)',
        'skeuo-btn-navy-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.3), 0 2px 4px 0 rgba(41, 39, 37, 0.2), 0 6px 14px -2px rgba(41, 39, 37, 0.28)',
        'skeuo-btn-navy-active': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.35), inset 0 1px 1px 0 rgba(0, 0, 0, 0.2), 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'skeuo-btn-blue': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.28), 0 1px 2px 0 rgba(165, 87, 50, 0.25), 0 3px 8px -1px rgba(185, 104, 64, 0.35)',
        'skeuo-btn-blue-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.38), 0 2px 4px 0 rgba(165, 87, 50, 0.30), 0 6px 16px -2px rgba(185, 104, 64, 0.45)',
        'skeuo-btn-blue-active': 'inset 0 2px 4px 0 rgba(41, 39, 37, 0.38), inset 0 1px 1px 0 rgba(0, 0, 0, 0.2), 0 1px 0 0 rgba(255, 255, 255, 0.15)',
        'skeuo-btn-light': 'inset 0 1px 0 0 rgba(255, 255, 255, 1), 0 1px 2px 0 rgba(41, 39, 37, 0.05), 0 2px 4px -1px rgba(41, 39, 37, 0.03)',
        'skeuo-btn-light-hover': 'inset 0 1px 0 0 rgba(255, 255, 255, 1), 0 2px 4px 0 rgba(41, 39, 37, 0.08), 0 5px 12px -2px rgba(41, 39, 37, 0.08)',
        'skeuo-btn-light-active': 'inset 0 2px 4px 0 rgba(41, 39, 37, 0.08), inset 0 1px 1px 0 rgba(41, 39, 37, 0.05), 0 1px 0 0 rgba(255, 255, 255, 0.8)',
        'skeuo-input': 'inset 0 1.5px 3px 0 rgba(41, 39, 37, 0.06), inset 0 1px 1px 0 rgba(41, 39, 37, 0.04), 0 1px 0 0 rgba(255, 255, 255, 0.9)',
        'skeuo-input-focus': 'inset 0 1px 2px 0 rgba(185, 104, 64, 0.08), 0 0 0 3px rgba(185, 104, 64, 0.16), 0 1px 0 0 #ffffff',
        'skeuo-well': 'inset 0 2px 4px 0 rgba(41, 39, 37, 0.05), inset 0 1px 2px 0 rgba(41, 39, 37, 0.03), 0 1px 0 0 rgba(255, 255, 255, 0.85)',
        'skeuo-embossed': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.9), 0 1px 2px 0 rgba(41, 39, 37, 0.05)',
        'skeuo-modal': '0 24px 48px -12px rgba(41, 39, 37, 0.28), 0 8px 16px -4px rgba(41, 39, 37, 0.12), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)',
      }
    },
  },
  plugins: [],
}
