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
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }, // Changed to -50% for smoother looping
        },
        shine: {
          '0%': { left: '-100%' },
          '100%': { left: '100%' }
        }
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        shine: 'shine 2s infinite'
      },
    },
  },
  plugins: [],
};
export default config;