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
        // 60% Dominant Base Color — Midnight Navy #101D2B
        dark: {
          950: '#101D2B', // Exact 60% Midnight Navy Canvas
          900: '#152638', // Main Card & Elevated Surface
          850: '#1A2F45', // Elevated Panels & Toolbars
          800: '#244F78', // 30% Ocean Blue Border/Panel
          750: '#2C5E8F',
          700: '#356EA5',
          600: '#4A87C4',
        },
        // 30% Secondary Supporting Color — Ocean Blue #244F78
        ocean: {
          DEFAULT: '#244F78', // Exact 30% Ocean Blue
          light: '#356EA5',
          hover: '#2D6294',
          dark: '#1A3A59',
          border: '#244F78',
        },
        // 30% Supporting Typography Neutral Scale (Crisp high-contrast ice blues)
        sand: {
          50: '#F4FAFE',
          100: '#E7F3FB',
          200: '#DDF0FA',
          300: '#D2E7F5', // Crisp readable body text on Midnight Navy
          400: '#8CAFCB', // Soft muted blue-gray for labels
          500: '#6388A6',
          600: '#476985',
          700: '#324E66',
          800: '#1F3447',
        },
        // 10% Accent Solid Color — Neon Cyan #55D0EC
        accent: {
          DEFAULT: '#55D0EC', // Exact 10% Neon Cyan
          hover: '#3ec4e2',
          light: '#7fe0f3',
          dark: '#22b6d8',
          subtle: 'rgba(85, 208, 236, 0.15)',
        },
        // Brand aliases for solid tokens
        brand: {
          DEFAULT: '#55D0EC',
          navy: '#101D2B',
          ocean: '#244F78',
          cyan: '#55D0EC',
          hover: '#3ec4e2',
          sand: '#D2E7F5',
          dark: '#101D2B',
          blue: '#244F78',
          light: '#D2E7F5',
          accent: '#55D0EC',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
