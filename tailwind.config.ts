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
        // Castle base palette
        castle: {
          void: "#08090d",
          stone: "#1a1c24",
          slate: "#252836",
          mist: "#353848",
          fog: "#4a4e66",
          ash: "#8b8fa8",
          parchment: "#f0e6c8",
          "parchment-dark": "#d4c49a",
          gold: "#c9a84c",
          "gold-bright": "#f0c040",
          "gold-dim": "#8a6f2e",
          candle: "#ff9d3d",
        },
        // Gryffindor
        gryffindor: {
          primary: "#740001",
          secondary: "#ae0001",
          accent: "#d3a625",
          light: "#eeba30",
          dark: "#4a0000",
        },
        // Ravenclaw
        ravenclaw: {
          primary: "#0e1a40",
          secondary: "#222f5b",
          accent: "#946b2d",
          light: "#c0c0c0",
          dark: "#0a1128",
        },
        // Hufflepuff
        hufflepuff: {
          primary: "#ecb939",
          secondary: "#f0c75e",
          accent: "#726255",
          light: "#f5d76e",
          dark: "#2a1a00",
        },
        // Slytherin
        slytherin: {
          primary: "#1a472a",
          secondary: "#2a623d",
          accent: "#aaaaaa",
          light: "#c0c0c0",
          dark: "#0d2614",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        display: ["Palatino Linotype", "Book Antiqua", "Palatino", "serif"],
        body: ["Garamond", "Georgia", "serif"],
        mono: ["Courier New", "Courier", "monospace"],
      },
      backgroundImage: {
        "castle-gradient": "linear-gradient(180deg, #08090d 0%, #1a1c24 50%, #0d0f18 100%)",
        "parchment-gradient": "linear-gradient(135deg, #f0e6c8 0%, #d4c49a 100%)",
        "gold-gradient": "linear-gradient(135deg, #c9a84c 0%, #f0c040 50%, #c9a84c 100%)",
        "gryffindor-gradient": "linear-gradient(135deg, #740001 0%, #ae0001 50%, #4a0000 100%)",
        "ravenclaw-gradient": "linear-gradient(135deg, #0e1a40 0%, #222f5b 50%, #0a1128 100%)",
        "hufflepuff-gradient": "linear-gradient(135deg, #ecb939 0%, #2a1a00 100%)",
        "slytherin-gradient": "linear-gradient(135deg, #1a472a 0%, #2a623d 50%, #0d2614 100%)",
      },
      animation: {
        "flicker": "flicker 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "sparkle": "sparkle 1.5s ease-in-out infinite",
        "rise": "rise 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "particle": "particle 8s linear infinite",
        "candle-flame": "candleFlame 2s ease-in-out infinite alternate",
        "owl-fly": "owlFly 1s ease-in-out",
        "confetti-fall": "confettiFall 3s linear forwards",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
          "75%": { opacity: "0.9" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 5px #c9a84c, 0 0 10px #c9a84c" },
          "50%": { boxShadow: "0 0 20px #f0c040, 0 0 40px #c9a84c, 0 0 60px #8a6f2e" },
        },
        sparkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.8)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { filter: "brightness(1)" },
          "50%": { filter: "brightness(1.2)" },
        },
        particle: {
          "0%": { transform: "translateY(100vh) translateX(0px)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-100px) translateX(50px)", opacity: "0" },
        },
        candleFlame: {
          "0%": { transform: "scaleX(1) scaleY(1)" },
          "100%": { transform: "scaleX(0.9) scaleY(1.1)" },
        },
        owlFly: {
          "0%": { transform: "translateX(-100px) translateY(10px)", opacity: "0" },
          "50%": { transform: "translateX(0px) translateY(-10px)", opacity: "1" },
          "100%": { transform: "translateX(0px) translateY(0px)", opacity: "1" },
        },
        confettiFall: {
          "0%": { transform: "translateY(-100px) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(100vh) rotate(720deg)", opacity: "0" },
        },
      },
      boxShadow: {
        "gold-glow": "0 0 15px rgba(201, 168, 76, 0.5), 0 0 30px rgba(201, 168, 76, 0.2)",
        "parchment": "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(240, 230, 200, 0.1)",
        "castle": "0 8px 32px rgba(0,0,0,0.8)",
        "candle-glow": "0 0 20px rgba(255, 157, 61, 0.4), 0 0 40px rgba(255, 157, 61, 0.1)",
        "inner-glow": "inset 0 0 20px rgba(201, 168, 76, 0.1)",
      },
      borderRadius: {
        "parchment": "2px 8px 4px 6px",
      },
    },
  },
  plugins: [],
};

export default config;
