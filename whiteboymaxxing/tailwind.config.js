/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: "#39ff14",
        toxic: "#00ff41",
        chrome: "#c8c8d0",
        dirty: "#e8e3d3",
        rust: "#ff6b1a",
        blood: "#ff2a2a",
        ink: "#0a0a0a",
        pump: "#a0ff00",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        pixel: ["var(--font-pixel)", "monospace"],
        graf: ["var(--font-graf)", "cursive"],
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "41.99%": { opacity: "1" },
          "42%": { opacity: "0" },
          "43%": { opacity: "1" },
          "47%": { opacity: "0.6" },
          "47.5%": { opacity: "1" },
        },
        glitch: {
          "0%, 100%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shake: {
          "0%, 100%": { transform: "rotate(-1deg) translate(0,0)" },
          "25%": { transform: "rotate(1deg) translate(1px,-1px)" },
          "50%": { transform: "rotate(-1deg) translate(-1px,1px)" },
          "75%": { transform: "rotate(1deg) translate(2px,1px)" },
        },
        spin3d: {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(360deg)" },
        },
        loadbar: {
          "0%": { width: "0%" },
          "20%": { width: "23%" },
          "40%": { width: "31%" },
          "60%": { width: "67%" },
          "80%": { width: "82%" },
          "100%": { width: "97%" },
        },
        bleep: {
          "0%, 100%": { textShadow: "0 0 8px #39ff14, 0 0 24px #39ff14" },
          "50%": { textShadow: "0 0 2px #39ff14, 0 0 6px #39ff14" },
        },
      },
      animation: {
        flicker: "flicker 4s infinite",
        glitch: "glitch 0.3s infinite",
        "glitch-slow": "glitch 2s infinite",
        scanline: "scanline 8s linear infinite",
        marquee: "marquee 30s linear infinite",
        "marquee-fast": "marquee 12s linear infinite",
        shake: "shake 0.3s infinite",
        spin3d: "spin3d 6s linear infinite",
        loadbar: "loadbar 4s ease-in-out infinite",
        bleep: "bleep 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
