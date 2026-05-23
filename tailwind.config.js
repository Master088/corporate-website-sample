/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        ink: '#0A0A0A',
        bone: '#F5F0E8',
        cream: '#FAF7F2',
        gold: '#C9A84C',
        'gold-light': '#E8D5A3',
        muted: '#6B6860',
        border: '#E2DDD5',
        surface: '#F5F0E8',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
        'fade-in': 'fadeIn 0.7s ease forwards',
        'scroll-line': 'scrollLine 2.2s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(36px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scrollLine: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
