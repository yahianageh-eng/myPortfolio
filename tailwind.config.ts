import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0d0f12",
        slate: "#12161b",
        glow: "#39ffbd",
        accent: "#3aa6ff",
        sand: "#e7e2da"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(57, 255, 189, 0.2), 0 10px 30px rgba(57, 255, 189, 0.12)",
        soft: "0 16px 40px rgba(0, 0, 0, 0.25)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at top left, rgba(58, 166, 255, 0.35), transparent 55%), radial-gradient(circle at 30% 10%, rgba(57, 255, 189, 0.3), transparent 50%)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-in": "fade-in 0.9s ease-out both"
      }
    }
  },
  plugins: []
} satisfies Config;
