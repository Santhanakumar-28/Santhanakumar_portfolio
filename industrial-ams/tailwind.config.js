/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#09090B",
        surface: "rgba(255,255,255,0.06)",
        "glass-border": "rgba(255,255,255,0.12)",
        cyan: { DEFAULT: "#22D3EE", 400: "#22D3EE", 500: "#06B6D4", 300: "#67E8F9" },
        blue: { DEFAULT: "#3B82F6", 400: "#60A5FA", 500: "#3B82F6" },
        purple: { DEFAULT: "#8B5CF6", 400: "#A78BFA", 500: "#8B5CF6" },
        emerald: { DEFAULT: "#10B981", 400: "#34D399", 500: "#10B981" },
        amber: { DEFAULT: "#F59E0B", 400: "#FBBF24" },
        rose: { DEFAULT: "#EF4444", 400: "#F87171" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "monospace"],
      },
      borderRadius: {
        "2xl": "18px",
        "3xl": "24px",
        "4xl": "32px",
      },
      backdropBlur: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "18px",
        xl: "24px",
        "2xl": "32px",
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(34,211,238,0.3), 0 0 60px rgba(34,211,238,0.1)",
        "glow-blue": "0 0 20px rgba(59,130,246,0.3), 0 0 60px rgba(59,130,246,0.1)",
        "glow-purple": "0 0 20px rgba(139,92,246,0.3), 0 0 60px rgba(139,92,246,0.1)",
        "glow-emerald": "0 0 20px rgba(16,185,129,0.3), 0 0 60px rgba(16,185,129,0.1)",
        "glow-amber": "0 0 20px rgba(245,158,11,0.3)",
        "glow-rose": "0 0 20px rgba(239,68,68,0.3)",
        glass: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        "glass-lg": "0 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
        float: "0 24px 64px rgba(0,0,0,0.6)",
      },
      animation: {
        "gradient-x": "gradient-x 8s ease infinite",
        "gradient-y": "gradient-y 8s ease infinite",
        aurora: "aurora 12s ease infinite",
        pulse2: "pulse2 2s cubic-bezier(0.4,0,0.6,1) infinite",
        shimmer: "shimmer 2s linear infinite",
        float: "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        spin3d: "spin3d 8s linear infinite",
        "count-up": "count-up 0.8s ease-out",
      },
      keyframes: {
        "gradient-x": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        aurora: {
          "0%": { backgroundPosition: "0% 0%, 100% 100%, 50% 50%" },
          "33%": { backgroundPosition: "100% 0%, 0% 100%, 50% 50%" },
          "66%": { backgroundPosition: "50% 100%, 50% 0%, 100% 50%" },
          "100%": { backgroundPosition: "0% 0%, 100% 100%, 50% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "glow-pulse": {
          "0%,100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
        "pulse2": {
          "0%,100%": { opacity: 1 },
          "50%": { opacity: 0.4 },
        },
      },
    },
  },
  plugins: [],
};
