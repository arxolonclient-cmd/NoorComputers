/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08214A",
          900: "#031835",
          800: "#0A2A5C",
          700: "#123A73",
          600: "#1D4E8F",
          500: "#3D6AA8",
        },
        paper: "#F6F7FA",
        accent: {
          DEFAULT: "#F5820B",
          dark: "#D96C04",
          light: "#FC9107",
        },
        neon: "#FC9107",
        deal: "#D96C04",
        gold: {
          DEFAULT: "#FC9107",
          dark: "#B45309",
        },
        success: "#10B981",
      },
      // Allow every integer opacity modifier (text-ink/45, border-ink/8, …)
      opacity: Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)]).reduce(
        (acc, [k, v]) => ({ ...acc, [k]: v }),
        {}
      ),
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
