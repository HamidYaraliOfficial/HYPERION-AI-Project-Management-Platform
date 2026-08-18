import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--hy-bg)",
        "bg-elevated": "var(--hy-bg-elevated)",
        "bg-mica": "var(--hy-bg-mica)",
        "bg-card": "var(--hy-bg-card)",
        border: "var(--hy-border)",
        "border-subtle": "var(--hy-border-subtle)",
        fg: "var(--hy-fg)",
        "fg-muted": "var(--hy-fg-muted)",
        "fg-subtle": "var(--hy-fg-subtle)",
        accent: "var(--hy-accent)",
        "accent-hover": "var(--hy-accent-hover)",
        "accent-fg": "var(--hy-accent-fg)",
        success: "var(--hy-success)",
        warning: "var(--hy-warning)",
        danger: "var(--hy-danger)",
        info: "var(--hy-info)"
      },
      fontFamily: {
        ui: ["var(--hy-font-ui)"],
        mono: ["var(--hy-font-mono)"]
      },
      borderRadius: {
        win: "8px",
        "win-sm": "4px",
        "win-lg": "12px"
      },
      boxShadow: {
        win: "0 1.6px 3.6px rgba(0,0,0,0.13), 0 0.3px 0.9px rgba(0,0,0,0.1)",
        "win-lg": "0 6.4px 14.4px rgba(0,0,0,0.18), 0 1.2px 3.6px rgba(0,0,0,0.11)",
        "win-flyout": "0 25.6px 57.6px rgba(0,0,0,0.22), 0 4.8px 14.4px rgba(0,0,0,0.18)"
      },
      backdropBlur: {
        mica: "40px",
        acrylic: "24px"
      },
      animation: {
        "fade-in": "fadeIn .18s ease-out",
        "slide-up": "slideUp .22s cubic-bezier(0.1,0.9,0.2,1)",
        "scale-in": "scaleIn .16s cubic-bezier(0.1,0.9,0.2,1)"
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        scaleIn: { from: { opacity: "0", transform: "scale(.97)" }, to: { opacity: "1", transform: "scale(1)" } }
      }
    }
  },
  plugins: []
};

export default config;
