module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1',
          400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155',
          800: '#1e293b', 900: '#0f172a', 950: '#020617',
        },
        lambo: {
          giallo: '#ffc000',
          'giallo-ombra': '#917300',
          carbony: '#202020',
          pure: '#000000',
          'carbon-deep': '#181818',
          pearl: '#ffffff',
          marble: '#f5f5f5',
          'graphite-border': '#494949',
          'steel-mid': '#7d7d7d',
          'ash-border': '#969696',
          anvil: '#313131',
        },
      },
      fontFamily: {
        lambo: ['"Barlow Condensed"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      letterSpacing: {
        lambo: '0.023em',
      }
    },
  },
  plugins: [require('@tailwindcss/forms')({ strategy: 'class' })],
}