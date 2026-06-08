import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FDF6F0",
          50: "#FFFBF7",
          100: "#FDF6F0",
          200: "#F8E9DC",
          300: "#F1D6BF",
        },
        rose: {
          DEFAULT: "#C9956C",
          50: "#FBF1E7",
          100: "#F4DCC2",
          200: "#E8C19B",
          300: "#D9A574",
          400: "#C9956C",
          500: "#B07A4F",
          600: "#8E5F3A",
        },
        plum: {
          DEFAULT: "#4A1942",
          50: "#F4E8F1",
          100: "#E2C2D9",
          200: "#C283B5",
          300: "#8E4A82",
          400: "#68265C",
          500: "#4A1942",
          600: "#3A1334",
          700: "#2A0E25",
          800: "#1F0A1C",
          900: "#150613",
        },
        blush: {
          DEFAULT: "#F4B8C1",
          50: "#FDF1F3",
          100: "#F8D9DF",
          200: "#F4B8C1",
          300: "#EE92A0",
        },
        ink: {
          DEFAULT: "#2B1A20",
          900: "#1A0F14",
          700: "#3A2429",
          500: "#5C3F46",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        dm: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        vibes: ["var(--font-great-vibes)", "cursive"],
      },
      borderRadius: {
        brand: "14px",
        "brand-lg": "22px",
        "brand-xl": "32px",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(74, 25, 66, 0.08)",
        card: "0 12px 40px rgba(74, 25, 66, 0.12)",
        glow: "0 0 40px rgba(201, 149, 108, 0.25)",
        plum: "0 12px 40px rgba(74, 25, 66, 0.35)",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "pulse-wa": "pulse-wa 2.5s ease infinite",
        "float-up": "float-up 0.6s ease forwards",
        "petal-bloom": "petal-bloom 0.8s ease-out forwards",
        "shimmer": "shimmer 3s linear infinite",
        "fade-up": "fade-up 0.7s ease-out forwards",
        "blob": "blob 12s ease-in-out infinite",
        "spin-slow": "spin 22s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-wa": {
          "0%,100%": { boxShadow: "0 4px 18px rgba(37,211,102,0.45)" },
          "50%": { boxShadow: "0 4px 28px rgba(37,211,102,0.85)" },
        },
        "float-up": {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "petal-bloom": {
          "0%": { transform: "scale(0) rotate(0deg)", opacity: "1" },
          "100%": { transform: "scale(2.4) rotate(45deg)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-20px) scale(1.05)" },
          "66%": { transform: "translate(-20px,20px) scale(0.95)" },
        },
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 80% 80% at 50% 0%, rgba(244,184,193,0.45) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 50%, rgba(201,149,108,0.18) 0%, transparent 60%)",
        "plum-rose":
          "linear-gradient(135deg, #4A1942 0%, #68265C 45%, #C9956C 100%)",
        "rose-cream":
          "linear-gradient(135deg, #FDF6F0 0%, #F4DCC2 50%, #F4B8C1 100%)",
        "soft-card":
          "linear-gradient(160deg, #FFFBF7 0%, #FBF1E7 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
