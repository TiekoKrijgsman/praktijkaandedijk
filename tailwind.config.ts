import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: "var(--font-poppins), sans-serif",
        custom: "var(--font-custom), sans-serif",
      },
      colors: {
        green: {
          50: "#f0f5ec",
          100: "#dce8d4",
          200: "#b8d1a8",
          300: "#93b589",
          400: "#719c3b",
          500: "#79994d",
          600: "#527a47",
          700: "#405e38",
          800: "#386427",
          900: "#2d4f1f",
          950: "#1a3010",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backgroundSize: {
        "flower-md": "200px 300px",
        "flower-lg": "250px 350px",
      },
      // Elevation tinted with the brand's deep green instead of neutral gray
      boxShadow: {
        soft: "0 1px 2px rgba(45,79,31,0.05), 0 8px 24px -8px rgba(45,79,31,0.10)",
        "soft-lg": "0 2px 4px rgba(45,79,31,0.06), 0 16px 40px -12px rgba(45,79,31,0.18)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
