import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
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
        success: "hsl(var(--success))",

        // Brand additional
        brand: {
          DEFAULT: "hsl(var(--brand))",
          coral: "hsl(var(--brand-coral))",
          "pill-from": "hsl(var(--brand-pill-from))",
          "pill-mid": "hsl(var(--brand-pill-mid))",
          "bg-light": "hsl(var(--brand-bg-light))",
        },

        // Neutrals (text / surface)
        text: {
          DEFAULT: "hsl(var(--text))",
          muted: "hsl(var(--text-muted))",
          "muted-alt": "hsl(var(--text-muted-alt))",
        },
        bg: "hsl(var(--bg))",
        "surface-tint": "hsl(var(--surface-tint))",
        "surface-tint-2": "hsl(var(--surface-tint-2))",

        // Border tokens (light → strong)
        "border-softest": "hsl(var(--border-softest))",
        "border-soft": "hsl(var(--border-soft))",
        "border-light": "hsl(var(--border-light))",
        "border-medium": "hsl(var(--border-medium))",
        "border-strong": "hsl(var(--border-strong))",
        "border-placeholder": "hsl(var(--border-placeholder))",
      },

      fontFamily: {
        display: ["STK Bureau Serif", "STK Bureau Serif Book-Trial", "Georgia", "serif"],
        sans: ["Satoshi", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mockup: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },

      // Display + body type scale (1:1 with original @theme: [size, { lineHeight, letterSpacing, fontWeight? }])
      fontSize: {
        "display-2xs": ["28px", { lineHeight: "1", letterSpacing: "-0.84px" }],
        "display-xs": ["32px", { lineHeight: "1", letterSpacing: "-0.96px" }],
        "display-2sm": ["36px", { lineHeight: "1", letterSpacing: "-1.08px" }],
        "display-sm": ["40px", { lineHeight: "1", letterSpacing: "-1.2px" }],
        "display-md": ["44px", { lineHeight: "1", letterSpacing: "-1.44px" }],
        "display-lg": ["48px", { lineHeight: "1", letterSpacing: "-1.44px" }],
        "display-xl": ["56px", { lineHeight: "1", letterSpacing: "-1.68px" }],
        "display-2xl": ["64px", { lineHeight: "1", letterSpacing: "-1.92px" }],
        "display-3xs": ["24px", { lineHeight: "1", letterSpacing: "-0.72px" }],
        "display-4xs": ["20px", { lineHeight: "1", letterSpacing: "-0.6px" }],
        "display-5xs": ["16px", { lineHeight: "1", letterSpacing: "-0.48px" }],
        eyebrow: ["14px", { lineHeight: "1", letterSpacing: "0.56px", fontWeight: "500" }],
        body: ["16px", { lineHeight: "1.3", letterSpacing: "-0.16px" }],
        "body-sm": ["14px", { lineHeight: "1.3", letterSpacing: "-0.14px" }],
        "body-xs": ["13px", { lineHeight: "1.3", letterSpacing: "-0.13px" }],
        "body-2xs": ["12px", { lineHeight: "1.3", letterSpacing: "-0.12px" }],
        "kpi-lg": ["33.333px", { lineHeight: "1", letterSpacing: "-1px" }],
        "kpi-md": ["28px", { lineHeight: "1", letterSpacing: "-0.84px" }],
        "kpi-delta": ["11.667px", { lineHeight: "1", letterSpacing: "-0.35px" }],
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "0.125rem",
        cta: "12px",
        card: "16px",
        section: "20px",
      },

      boxShadow: {
        "cta-primary": "0 0 6px rgb(0 0 0 / 0.15), inset 0 1px 0 0 #000, inset 0 3px 1px 0 rgb(255 255 255 / 0.15)",
        "cta-primary-hover": "0 8px 24px -6px rgb(232 38 27 / 0.4), inset 0 1px 0 0 #000, inset 0 3px 1px 0 rgb(255 255 255 / 0.18)",
        "cta-primary-active": "0 0 4px 0 rgb(0 0 0 / 0.2), inset 0 1px 0 0 #000, inset 0 3px 1px 0 rgb(255 255 255 / 0.1)",
        "cta-secondary-hover": "0 8px 24px -8px rgb(232 38 27 / 0.25)",
        "card-outer": "0 4px 12px rgb(184 184 184 / 0.15)",
        "card-inner": "0 3.333px 10px rgb(184 184 184 / 0.15)",
        "card-hover-brand": "0 8px 24px -8px rgb(232 38 27 / 0.25)",
        "card-lead-brand": "0 12px 28px -10px rgb(232 38 27 / 0.25)",
        "card-lift": "0 3.333px 5px rgb(184 184 184 / 0.15)",
        "solution-card": "0 -4px 16px -4px rgba(0, 0, 0, 0.04), 0 20px 40px -16px rgba(0, 0, 0, 0.12)",
        "metric-card-mobile": "0 8px 24px -8px rgb(184 184 184 / 0.25), 0 2px 6px 0 rgb(184 184 184 / 0.12)",
        "metric-card-row": "0 4px 16px -4px rgb(184 184 184 / 0.18), 0 2px 4px 0 rgb(184 184 184 / 0.08)",
      },

      dropShadow: {
        "card-lift": "0 3.333px 5px rgba(184, 184, 184, 0.15)",
        "card-inner": "0 3.333px 10px rgba(184, 184, 184, 0.15)",
        "card-hover-bloom": "0 8px 24px -8px rgba(232, 38, 27, 0.2)",
        "card-hover-bloom-strong": "0 12px 24px -8px rgba(232, 38, 27, 0.25)",
        "card-lead": "0 12px 28px -10px rgba(232, 38, 27, 0.25)",
        "order-glow": "0 3.333px 12.5px rgba(232, 38, 27, 0.15)",
        "chip-active": "0 0 6px rgba(232, 38, 27, 0.1)",
      },

      backgroundImage: {
        "gradient-brand": "linear-gradient(135.726deg, rgb(232, 38, 27) 51.858%, rgb(255, 135, 128) 84.828%)",
        "gradient-pill": "linear-gradient(166deg, rgb(232, 38, 27) 52%, rgb(255, 135, 128) 85%)",
        "gradient-bars": "linear-gradient(170.456deg, rgb(232, 38, 27) 5.7534%, rgba(255, 135, 128, 0.3) 91.8%)",
        "gradient-bars-tilted": "linear-gradient(-3.17351deg, rgb(232, 38, 27) 28.345%, rgb(255, 135, 128) 99.633%)",
        "gradient-savings": "linear-gradient(162.585deg, rgb(255, 255, 255) 45.003%, rgb(255, 135, 128) 106.69%)",
        "gradient-gray-soft": "linear-gradient(to left, rgba(214, 205, 196, 0.5), rgba(230, 224, 217, 0.5))",
        "gradient-ssot-active": "linear-gradient(30.938deg, #e8261b 23.991%, #ff8780 103.34%)",
        "gradient-red-pill": "linear-gradient(to right, hsl(var(--brand-pill-from)), hsl(var(--brand-pill-mid)), hsl(var(--brand-pill-from)))",
        "gradient-brand-soft": "linear-gradient(135.7deg, rgb(232, 38, 27) 52%, rgb(255, 135, 128) 85%)",
        "gradient-brand-horizontal": "linear-gradient(58.5deg, rgb(232, 38, 27) 24%, rgb(255, 135, 128) 103%)",
        "gradient-value": "linear-gradient(125.3deg, rgb(232, 38, 27) 45%, rgb(255, 135, 128) 107%)",
        "gradient-value-steep": "linear-gradient(148.279deg, rgb(232, 38, 27) 45.003%, rgb(255, 135, 128) 106.69%)",
        "gradient-impact-dark": "linear-gradient(135deg, #2a0e0d 0%, #6b1c17 35%, #e8261b 75%, #ff8780 100%)",
        "gradient-sticky-fade": "linear-gradient(to top, rgb(255 255 255 / 0.95) 0%, rgb(255 255 255 / 0.6) 50%, transparent 100%)",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
      },

      maxWidth: {
        "page-frame": "1440px",
        "hero-bg": "1440px",
        landing: "1440px",
        "card-cta": "1360px",
        "section-wide": "1104px",
        content: "1096px",
        "content-narrow": "1048px",
        trust: "896px",
        "industries-heading": "632px",
        "problem-heading": "544px",
        "heading-sm": "424px",
      },

      minHeight: {
        "outcome-card": "180px",
      },

      spacing: {
        // Values used across ported components that Tailwind v3.4 lacks natively
        // (v4 had an extended scale). n = n * 0.25rem, matching Tailwind's spacing unit.
        "3.25": "0.8125rem",
        "4.5": "1.125rem",
        "7.5": "1.875rem",
        "13": "3.25rem",
        "15": "3.75rem",
        "17": "4.25rem",
        "18": "4.5rem",
        "19": "4.75rem",
        "22": "5.5rem",
        "25": "6.25rem",
        "26": "6.5rem",
        "30": "7.5rem",
        "35": "8.75rem",
        "45": "11.25rem",
        "46": "11.5rem",
        "50": "12.5rem",
        "55": "13.75rem",
        "68": "17rem",
        "70": "17.5rem",
        "76": "19rem",
        "86": "21.5rem",
        "89": "22.25rem",
        "90": "22.5rem",
        "91": "22.75rem",
        "95": "23.75rem",
        "100": "25rem",
        "102": "25.5rem",
        "127": "31.75rem",
        "134": "33.5rem",
        "144": "36rem",
        "182": "45.5rem",
        "225": "56.25rem",
        "239": "59.75rem",
        "267": "66.75rem",
      },

      height: {
        "tab-trigger": "65px",
        "mobile-cta": "52px",
        "cta-sm": "36px",
        "cta-md": "44px",
        "cta-lg": "52px",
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
