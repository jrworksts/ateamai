import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0E1726",
        sand: "#F5EFE6",
        ember: "#FF7A45",
        coral: "#F25F5C",
        gold: "#E7B75F",
        teal: "#2FA6A0",
        slate: "#728197",
      },
      fontFamily: {
        sans: ['"Avenir Next"', '"Segoe UI"', "sans-serif"],
        display: ['"Satoshi"', '"Avenir Next Condensed"', '"Trebuchet MS"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 60px rgba(255, 122, 69, 0.18)",
        panel: "0 20px 60px rgba(16, 24, 40, 0.08)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
