// 文件路径：tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#070a10',
        'brand-light': '#F8F4E6',
        'brand-red': '#9b2226',
        'brand-gold': '#d4af37',
        'brand-cyan': '#0891b2',
        'brand-panel': 'rgba(10, 15, 24, 0.75)',
      },
      fontFamily: {
        'serif': ['"Noto Serif SC"', 'serif'],
        'sans': ['system-ui', 'sans-serif'],
        'mono': ['system-ui', 'monospace'],
      },
      boxShadow: {
        'glow-red': '0 0 25px rgba(155, 34, 38, 0.6)',
        'glow-gold': '0 0 25px rgba(212, 175, 55, 0.6)',
        'glow-cyan': '0 0 25px rgba(8, 145, 178, 0.6)',
      }
    },
  },
  plugins: [],
}