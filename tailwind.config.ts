import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#06070B',
        navy: {
          950: '#080B14',
          900: '#0B0F1A',
          800: '#111827',
          700: '#1A233A',
        },
        crimson: {
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          900: '#7F1D1D',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'crimson-gradient': 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)',
        'subtle-radial': 'radial-gradient(circle at 50% 0%, rgba(239, 68, 68, 0.14), transparent 60%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        crimson: '0 0 28px -4px rgba(239, 68, 68, 0.35)',
        'crimson-sm': '0 0 14px -2px rgba(239, 68, 68, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 7s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
