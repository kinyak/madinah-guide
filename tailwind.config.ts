import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Amiri"', '"Noto Naskh Arabic"', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#070D0B',
          900: '#0B1210',
          850: '#111C18',
          800: '#172621',
        },
        champagne: {
          300: '#E8CFA0',
          400: '#D4AF6A',
          500: '#B8914B',
        },
        parchment: {
          50: '#FFFDF9',
          100: '#F7F4ED',
          200: '#EFEAE0',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
