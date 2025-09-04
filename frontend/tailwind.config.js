/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdff',
          100: '#ccf7fe',
          200: '#99effd',
          300: '#5de2fa',
          400: '#33b2bd', // Your main cyan color
          500: '#2a9ba5',
          600: '#238490',
          700: '#1d6d7a',
          800: '#175664',
          900: '#13484c', // Your main dark teal color
        },
        secondary: {
          50: '#f6fffe',
          100: '#c4fffe',
          200: '#8efffd',
          300: '#5afffc',
          400: '#33b2bd',
          500: '#2dd4bf',
          600: '#14b8a6',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        accent: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        neutral: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
        },
        dark: {
          50: '#f0f9f9',
          100: '#d4eded',
          200: '#a9dbdb',
          300: '#7ec9c9',
          400: '#53b7b7',
          500: '#3a9999',
          600: '#2f7b7b',
          700: '#245d5d',
          800: '#1a4040',
          900: '#13484c', // Your dark teal as the darkest shade
        }
      },
      fontFamily: {
        sans: ['Satoshi', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}