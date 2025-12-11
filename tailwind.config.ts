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
                background: "#0b0b0f",
                foreground: "#ededed",
                primary: {
                    DEFAULT: "#00f5ff", // Electric Cyan
                    foreground: "#000000",
                },
                secondary: {
                    DEFAULT: "#8a2be2", // Subtle Violet
                    foreground: "#ffffff",
                },
                accent: {
                    DEFAULT: "#00ff88", // Green
                    foreground: "#000000",
                },
                surface: "#121217",
            },
            fontFamily: {
                sans: ["var(--font-inter)"],
            },
            animation: {
                "spin-slow": "spin 8s linear infinite",
                "float": "float 6s ease-in-out infinite",
                "pulse-glow": "pulse-glow 4s ease-in-out infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                "pulse-glow": {
                    "0%, 100%": { opacity: "1", transform: "scale(1)" },
                    "50%": { opacity: "0.8", transform: "scale(1.05)" },
                }
            },
        },
    },
    plugins: [],
};
export default config;
