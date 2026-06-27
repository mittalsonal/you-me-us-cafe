import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF7ED",
        peach: "#FDBA74",
        coral: "#FB7185",
        candy: "#F9A8D4",
        butter: "#FDE68A",
        mint: "#86EFAC",
        lavender: "#C4B5FD",
        coffee: "#3B2418",
        caramel: "#92400E",
      },
      boxShadow: {
        glow: "0 24px 70px rgba(251, 113, 133, 0.25)",
        soft: "0 18px 48px rgba(59, 36, 24, 0.14)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease both",
        shine: "shine 2.8s ease-in-out infinite",
        blob: "blob 11s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(4deg)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shine: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(18px, -24px) scale(1.08)" },
          "66%": { transform: "translate(-16px, 14px) scale(0.94)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
