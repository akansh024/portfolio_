import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        lime: "var(--lime)",
        danger: "var(--danger)"
      },
      fontFamily: {
        body: ["var(--font-body)"],
        display: ["var(--font-display)"]
      },
      boxShadow: {
        glow: "var(--shadow-glow)"
      },
      backgroundImage: {
        "section-radial":
          "radial-gradient(circle at top, rgba(106, 240, 255, 0.14), rgba(4, 9, 22, 0) 55%)"
      }
    }
  },
  plugins: []
};

export default config;
