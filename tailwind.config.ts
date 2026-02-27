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
        primary: "#00FFD8",
        "accent-red": "#FF2D2D",
        "background-dark": "#0A0A0A",
        "card-bg": "rgba(15, 15, 15, 0.8)",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "2px",
        xl: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
