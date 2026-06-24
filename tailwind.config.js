/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vip: {
          black: "#0a0a0a",
          charcoal: "#121212",
          red: "#e10600",
          redDark: "#9c0000",
          gold: "#c9a14a",
          gray: "#1a1a1a",
        },
      },
      fontFamily: {
        display: ["var(--font-anton)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "red-glow":
          "radial-gradient(60% 50% at 50% 0%, rgba(225,6,0,0.25) 0%, rgba(10,10,10,0) 70%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
