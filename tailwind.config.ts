import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#C9A035",
        "gold-light": "#E4C165",
        cream: "#F5EFE0",
        "dark-brown": "#1A1108",
        "text-light": "#F8F4EC",
        "gray-warm": "#9A8F7E",
        "surface": "#111008",
        "surface-2": "#1C1810",
      },
      fontFamily: {
        playfair: ["'Playfair Display'", "Georgia", "serif"],
        inter: ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
