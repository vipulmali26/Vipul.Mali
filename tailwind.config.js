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
        dark: {
          bg: '#0A0A0A',
          secondary: '#111111',
          card: '#171717',
          cardHover: '#1f1f1f',
          border: 'rgba(255, 255, 255, 0.08)',
          text: '#F5F5F5',
          muted: '#A3A3A3',
        },
        light: {
          bg: '#FAFAFA',
          secondary: '#F3F4F6',
          card: '#FFFFFF',
          cardHover: '#F9FAFB',
          border: 'rgba(0, 0, 0, 0.08)',
          text: '#111111',
          muted: '#6B7280',
        },
        accent: {
          purple: '#8B5CF6',
          cyan: '#06B6D4',
          purpleLight: '#7C3AED',
          cyanLight: '#0891B2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
