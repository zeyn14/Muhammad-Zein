import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { zein: { bg: "#090909", primary: "#E8D8C8", secondary: "#C7B299", accent: "#A01A1A", white: "#FFFFFF" } },
      fontFamily: { heading: ["var(--font-heading)", "Bebas Neue", "sans-serif"], body: ["var(--font-body)", "Poppins", "sans-serif"], quote: ["var(--font-quote)", "Cormorant Garamond", "serif"] },
      boxShadow: { glow: "0 0 80px rgba(160, 26, 26, 0.3)" }
    }
  },
  plugins: []
};

export default config;
