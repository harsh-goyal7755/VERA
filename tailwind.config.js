/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        vera: {
          bg: '#090817',
          surface: '#0D1020',
          card: '#15172B',
          cardHover: '#1B1E38',
          border: 'rgba(168, 85, 247, 0.18)',
          borderGlow: 'rgba(196, 181, 253, 0.35)',
          primary: '#7C3AED',
          accent: '#A855F7',
          lavender: '#C4B5FD',
          lightLavender: '#DDD6FE',
          darkLavender: '#6D28D9',
          glow: 'rgba(124, 58, 237, 0.4)',
          text: '#F3F4F6',
          muted: '#9CA3AF'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif']
      },
      boxShadow: {
        'glow-sm': '0 0 15px -3px rgba(168, 85, 247, 0.25)',
        'glow-md': '0 0 25px -4px rgba(124, 58, 237, 0.35)',
        'glow-lg': '0 0 40px -5px rgba(168, 85, 247, 0.45)',
        'inner-glow': 'inset 0 0 15px 0 rgba(196, 181, 253, 0.1)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
