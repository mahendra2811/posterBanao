import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Brand Colors
        "brand-blue": {
          900: '#0A1628',
          800: '#111D35',
          700: '#1A2744',
          500: '#1E6FD9',
          400: '#2B88F0',
          300: '#5BA3F5',
          200: '#A8D1FA',
          100: '#E3F0FC',
        },
        "brand-orange": {
          600: '#E8620A',
          500: '#F28527',
          400: '#F5A54D',
          200: '#FCDBB0',
          100: '#FEF0DD',
        },
        // Semantic
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#2B88F0',
        // Surface colors
        page: {
          dark: '#0A1628',
          light: '#F5F7FA',
        },
        surface: {
          dark: '#111D35',
          light: '#FFFFFF',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        card: "12px",
        button: "8px",
        modal: "16px",
        pill: "20px",
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans Devanagari", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        shimmer: {
          "0%": {
            backgroundPosition: "-1000px 0",
          },
          "100%": {
            backgroundPosition: "1000px 0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 1.5s linear infinite",
      },
      backdropBlur: {
        xl: "12px",
      },
    },
  },
  plugins: [
    require("tailwindcss/plugin")(({ addUtilities }: any) => {
      addUtilities({
        // Glass card utilities
        ".glass-card": {
          "@apply bg-white/55 dark:bg-white/[0.06] border border-white/60 dark:border-white/10 backdrop-blur-xl rounded-xl": {},
        },
        ".glass-surface": {
          "@apply bg-white/70 dark:bg-white/[0.08] border border-white/70 dark:border-white/15 backdrop-blur-xl": {},
        },
        ".text-gradient": {
          "@apply bg-gradient-to-r from-brand-blue-500 to-brand-orange-600 bg-clip-text text-transparent": {},
        },
      })
    }),
  ],
} satisfies Config

export default config