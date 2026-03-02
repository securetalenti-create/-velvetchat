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
        primary: {
          DEFAULT: '#2B0A3D',
          dark: '#1a0625',
          light: '#3d0e55',
        },
        accent: {
          DEFAULT: '#7C3AED',
          dark: '#6d28d9',
          light: '#8b5cf6',
        },
        background: {
          DEFAULT: '#0B0B0F',
          lighter: '#1a1a1f',
          card: '#151519',
        },
        text: {
          DEFAULT: '#E5E7EB',
          muted: '#9CA3AF',
          dark: '#6B7280',
        }
      },
    },
  },
  plugins: [],
};
export default config;
