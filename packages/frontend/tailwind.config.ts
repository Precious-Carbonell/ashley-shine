import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#FDE6EC",
        secondary: "#FFF9F7",
        accent: "#E63950",
        "accent-hover": "#C22A3E",
        highlight: "#F7C5D8",
        text: "#3A2A2E",
        border: "#F1B8C9",
      },
      fontFamily: {
        heading: ['"Playfair Display"', "serif"],
        body: ['"Poppins"', "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "1.25rem",
        xl: "1.5rem",
        "2xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(230, 57, 80, 0.08)",
        "soft-lg": "0 8px 32px rgba(230, 57, 80, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
