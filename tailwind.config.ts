import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: ["selector", "[data-theme=\"dark\"]"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        ink: "var(--ink)",
        card: "var(--card)",
        sub: "var(--sub)",
        dot: "var(--dot)",
        purple: "#39FF6A",
        folderblue: "#24E0FF",
        folderred: "#FF2E6C",
        folderyellow: "#EAB308",
        progressgreen: "#39FF6A",
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "monospace"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        pixel: "3px 3px 0 var(--ink)",
        pixelSm: "2px 2px 0 var(--ink)",
        pixelLg: "6px 6px 0 var(--ink)",
      },
    },
  },
  plugins: [],
};
export default config;
