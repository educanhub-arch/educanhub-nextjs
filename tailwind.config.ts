import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-newsreader)", "Newsreader", "Georgia", "serif"],
        sans: ["var(--font-geist)", "Geist", "Inter", "sans-serif"],
      },
      colors: {
        brand: {
          surface: "#faf9f6",
          primary: "#182419",
          secondary: "#5c614d",
          outlineVariant: "#c4c8c0",
          container: "#efeeeb",
          containerLow: "#f4f3f1",
          onSurfaceVariant: "#444842",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
