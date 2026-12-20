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
        // Pure Obsidian Black Canvas (Reference Theme)
        obsidian: {
          DEFAULT: '#000000',
          950: '#050506',
          900: '#0B0B0D',
          850: '#121215',
          800: '#1A1A1E',
          700: '#27272C',
        },
        // Flame Orange-Red Accent System (Reference Theme)
        flame: {
          DEFAULT: '#FF551A',
          bright: '#FF6B2B',
          peach: '#FFAE82',
          deep: '#D93800',
          ember: '#B82D00',
          soft: 'rgba(255, 85, 26, 0.12)',
        },
        // Crisp Zinc/White Typography Scale
        ink: {
          50: '#FFFFFF',
          100: '#F4F4F5',
          200: '#E4E4E7',
          300: '#B5B5BD',
          400: '#8E8E98',
          500: '#686872',
          600: '#44444C',
          700: '#2B2B31',
        },
      },
      fontFamily: {
        display: ['Unbounded', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        flame: '0 8px 30px rgba(255, 85, 26, 0.35)',
        'flame-lg': '0 12px 40px rgba(255, 85, 26, 0.45)',
        'flame-sm': '0 4px 18px rgba(255, 85, 26, 0.28)',
      },
      animation: {
        'marquee-slow': 'marquee 28s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
