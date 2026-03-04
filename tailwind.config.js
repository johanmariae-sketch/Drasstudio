/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: '#1A1714',
        'obsidian-light': '#2C2420',
        terra: '#B8965A',
        'terra-dark': '#9A7A45',
        'terra-light': '#D4AF6E',
        ivory: '#F2EDE6',
        slate: '#4A4038',
        sage: '#8B7D6B',
        'sage-dark': '#6B5D4D',
        'sage-light': '#A89886',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
        '6xl': '4rem',
      },
    },
  },
  plugins: [],
}
