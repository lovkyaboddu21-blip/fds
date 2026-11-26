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
        obsidian: {
          950: '#05060A',
          900: '#07080E',
          850: '#0C0A14',
          800: '#120F1D',
          750: '#181426',
          700: '#221D35',
        },
        mocha: {
          deep: '#0C0705',
          base: '#140D0A',
          surface: '#1E130F',
          card: '#261814',
          border: '#442B24',
        },
        neon: {
          rose: '#F43F5E',
          magenta: '#D946EF',
          violet: '#9333EA',
          purple: '#A855F7',
          cyan: '#38BDF8',
          lavender: '#D8B4FE',
          amber: '#F59E0B',
          emerald: '#10B981',
        },
        glass: {
          card: 'rgba(19, 14, 27, 0.72)',
          surface: 'rgba(28, 20, 40, 0.65)',
          border: 'rgba(255, 255, 255, 0.08)',
          glow: 'rgba(217, 70, 239, 0.15)',
        },
        // Kept for backward compatibility
        champagne: {
          50: '#0C0A14',
          100: '#07080E',
          200: '#141122',
          300: '#231B32',
          DEFAULT: '#D8B4FE',
          400: '#94A3B8',
          500: '#64748B',
        },
        burgundy: {
          DEFAULT: '#D946EF',
          hover: '#C026D3',
          dark: '#86198F',
          light: 'rgba(217, 70, 239, 0.15)',
          border: 'rgba(217, 70, 239, 0.35)',
          glow: 'rgba(217, 70, 239, 0.45)',
        },
        oxblood: {
          DEFAULT: '#F43F5E',
          light: '#FB7185',
          dark: '#BE123C',
        },
        ivory: {
          DEFAULT: '#0F0C18',
          card: '#151122',
          border: '#271F36',
          subtle: '#1C152B',
        },
        nearblack: {
          DEFAULT: '#F8FAFC',
          dark: '#E2E8F0',
          muted: '#94A3B8',
          subtle: '#64748B',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Urbanist"', '"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Urbanist"', '"Outfit"', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        credits: ['"Urbanist"', '"Outfit"', 'sans-serif'],
      },
      aspectRatio: {
        'poster': '2 / 3',
        'backdrop': '16 / 9',
        'wide': '21 / 9',
      },
      boxShadow: {
        'neon-magenta': '0 0 25px rgba(217, 70, 239, 0.35)',
        'neon-rose': '0 0 25px rgba(244, 63, 94, 0.35)',
        'neon-cyan': '0 0 25px rgba(56, 189, 248, 0.35)',
        'neon-violet': '0 0 35px rgba(147, 51, 234, 0.4)',
        'glass-card': '0 12px 36px 0 rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        'glass-hover': '0 20px 48px 0 rgba(0, 0, 0, 0.7), 0 0 30px rgba(217, 70, 239, 0.25)',
      },
      backgroundImage: {
        'laser-gradient': 'linear-gradient(135deg, #FF007A 0%, #D946EF 50%, #7928CA 100%)',
        'cyan-purple-gradient': 'linear-gradient(135deg, #38BDF8 0%, #818CF8 50%, #C084FC 100%)',
        'gold-amber-gradient': 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      }
    },
  },
  plugins: [],
}
