import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
        danger: "hsl(var(--danger))",
      },
      fontFamily: {
        sans: ["Aptos", "\"Segoe UI Variable\"", "\"Trebuchet MS\"", "sans-serif"],
        display: ["Georgia", "\"Times New Roman\"", "serif"],
      },
      boxShadow: {
        soft: "0 22px 55px -28px rgba(17, 24, 39, 0.24)",
        glow: "0 0 0 1px rgba(255,255,255,0.24), 0 24px 100px -48px rgba(255, 107, 70, 0.55)",
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top left, rgba(255,148,112,0.20), transparent 32%), radial-gradient(circle at 80% 20%, rgba(116,119,255,0.18), transparent 28%), radial-gradient(circle at bottom right, rgba(50,162,135,0.18), transparent 28%)",
      },
    },
  },
  plugins: [],
};

export default config;
