/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#C8102E',
          'red-dark': '#A00D24',
          'red-light': '#E01535',
        },
        dark: {
          DEFAULT: '#0A0A0A',
          100: '#111111',
          200: '#181818',
          300: '#222222',
          400: '#2C2C2C',
          500: '#383838',
          600: '#484848',
        },
        light: {
          DEFAULT: '#FFFFFF',
          100: '#F7F7F7',
          200: '#EFEFEF',
          300: '#DEDEDE',
          muted: '#9A9A9A',
          subtle: '#606060',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'float-a': 'float 4s ease-in-out infinite',
        'float-b': 'float 5s ease-in-out infinite 1s',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'glow-red': '0 0 40px rgba(200, 16, 46, 0.3)',
        'glow-sm': '0 0 20px rgba(200, 16, 46, 0.15)',
        card: '0 4px 24px rgba(0,0,0,0.5)',
        'card-hover': '0 16px 56px rgba(0,0,0,0.7)',
      },
    },
  },
  plugins: [],
}

