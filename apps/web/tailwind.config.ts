import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"]
      },
      colors: {
        background: "#0b0b0f",
        surface: "#14141b",
        accent: {
          DEFAULT: "#6366f1",
          foreground: "#f8fafc"
        },
        muted: {
          DEFAULT: "#1f1f29",
          foreground: "#9ca3af"
        }
      },
      boxShadow: {
        glow: "0 0 24px rgba(99, 102, 241, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
