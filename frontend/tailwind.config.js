/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f0f0ff',
          100: '#e0e0ff',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
      },
      animation: {
        'gradient-shift': 'gradientShift 8s ease infinite',
        'float':          'float 6s ease-in-out infinite',
        'fade-up':        'fadeUp 0.6s ease forwards',
        'icon-drift':     'iconDrift 20s linear infinite',
        'pulse-soft':     'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        gradientShift: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%':     { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-14px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        iconDrift: {
          '0%':   { backgroundPosition: '0px 0px' },
          '100%': { backgroundPosition: '80px 80px' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.06' },
          '50%':     { opacity: '0.12' },
        },
      },
    },
  },
  plugins: [],
}
