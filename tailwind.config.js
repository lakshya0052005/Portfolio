/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        obsidian: {
          950: '#040711',
          900: '#070B19',
          850: '#0C1224',
          800: '#111931',
          700: '#1A2542'
        },
        electric: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB'
        },
        indigoGlow: {
          400: '#818CF8',
          500: '#6366F1'
        }
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(59, 130, 246, 0.35)',
        'glow-sm': '0 0 20px -6px rgba(59, 130, 246, 0.25)',
        card: '0 20px 50px -24px rgba(2, 6, 23, 0.55)'
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(15, 23, 42, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.05) 1px, transparent 1px)'
      },
      backgroundSize: {
        grid: '44px 44px'
      }
    }
  },
  plugins: []
};
