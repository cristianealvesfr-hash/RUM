/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#00E65B',        // Verde vibrante / elétrico da logo FAM RUN
          'green-light': '#10B981', // Verde esmeralda esportivo
          'green-hover': '#00C84E', // Verde para hover
          'green-glow': 'rgba(0, 230, 91, 0.25)',
          black: '#090D14',        // Preto profundo esportivo
          dark: '#111827',         // Cinza escuro para cards/backgrounds
          muted: '#64748B',        // Cinza médio para legendas
          border: '#E2E8F0',       // Borda limpa
          surface: '#F8FAFC',      // Fundo suave de seções
        }
      },
      boxShadow: {
        'glow-green': '0 0 25px rgba(0, 230, 91, 0.35)',
        'glow-green-sm': '0 0 15px rgba(0, 230, 91, 0.2)',
        'sport-card': '0 10px 30px -5px rgba(0, 0, 0, 0.06), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'sport-hover': '0 20px 35px -5px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '.8', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
