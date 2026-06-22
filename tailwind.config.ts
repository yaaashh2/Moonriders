import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "mr-black": "#050505",
        "mr-dark": "#0a0a0a",
        "mr-red": "#e63939",
        "mr-orange": "#f77f00",
        "mr-gray": "#1a1a1a",
        "mr-light": "#f0f0f0",
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        glitch: "glitch 3s infinite",
        scanline: "scanline 6s linear infinite",
        "tire-skid": "tireSkid 1.5s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(230, 57, 57, 0.5)" },
          "50%": { boxShadow: "0 0 60px rgba(230, 57, 57, 0.8), 0 0 120px rgba(247, 127, 0, 0.3)" },
        },
        glitch: {
          "0%, 90%, 100%": { transform: "translate(0)" },
          "91%": { transform: "translate(-2px, 1px)" },
          "92%": { transform: "translate(2px, -1px)" },
          "93%": { transform: "translate(-1px, -1px)" },
          "94%": { transform: "translate(1px, 2px)" },
          "95%": { transform: "translate(-1px, -2px)" },
          "96%": { transform: "translate(2px, 1px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        tireSkid: {
          "0%": { width: "0%", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { width: "100%", opacity: "0.3" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      backgroundImage: {
        "carbon-fiber":
          "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.02) 2px, rgba(255,255,255,0.02) 4px)",
        "grid-pattern":
          "linear-gradient(rgba(230,57,57,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,57,0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
