import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E5C158",
          dark: "#AA8825",
        },
        carbon: {
          DEFAULT: "#09090B",
          card: "#121215",
          border: "#27272A",
        },
      },
    },
  },
  plugins: [],
};

export default config;
