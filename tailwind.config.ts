import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs shadcn
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
      
        background: "var(--background)",
        foreground: "var(--foreground)",
      
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
      
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
      
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
      
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
          dim: "#6b7691",
        },
      
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
      
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
      
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
      
        sidebar: {
          DEFAULT: "var(--sidebar)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      
        // Tes couleurs XTrack
        ink: {
          DEFAULT: "#05070e",
          900: "#05070e",
          800: "#080b14",
          700: "#0c111d",
          600: "#0f1626",
          500: "#141d31",
        },
      
        brand: {
          DEFAULT: "#1f6bff",
          bright: "#4d90ff",
          deep: "#0b3fb0",
          soft: "#9fbdff",
        },
      
        chart: {
          1: "var(--chart-1)",
          2: "var(--chart-2)",
          3: "var(--chart-3)",
          4: "var(--chart-4)",
          5: "var(--chart-5)",
        },
      },
      fontFamily: {
        display: ["Saira", "system-ui", "sans-serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(31,107,255,0.25), 0 20px 60px -20px rgba(31,107,255,0.45)",
        "glow-sm": "0 0 30px -8px rgba(31,107,255,0.55)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
        dash: {
          to: { strokeDashoffset: "-1000" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-bg": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "lights-on": {
          "0%": { opacity: "0" },
          "8%": { opacity: "0.55" },
          "13%": { opacity: "0.1" },
          "22%": { opacity: "0.85" },
          "28%": { opacity: "0.2" },
          "42%": { opacity: "1" },
          "48%": { opacity: "0.55" },
          "58%": { opacity: "1" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 3s ease-out infinite",
        dash: "dash 14s linear infinite",
        "fade-in": "fade-in 0.6s ease forwards",
        "fade-bg": "fade-bg 0.9s ease-out both",
        "lights-on": "lights-on 2.8s ease-in-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
