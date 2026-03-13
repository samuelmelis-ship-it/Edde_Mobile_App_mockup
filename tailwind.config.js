/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        bg: '#0A0612',
        surface: '#1A1230',
        'surface-alt': '#221842',
        border: '#2D1A4A',
        'border-light': 'rgba(255,255,255,0.08)',
        primary: '#7C3AED',
        'primary-dark': '#5B21B6',
        'primary-light': '#A855F7',
        'primary-muted': 'rgba(124,58,237,0.18)',
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      },
      backdropBlur: {
        '2xl': '24px',
        '3xl': '32px',
      },
      boxShadow: {
        'glass': '0 4px 24px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
        'glass-elevated': '0 8px 32px rgba(0,0,0,0.18), 0 2px 4px rgba(0,0,0,0.1)',
        'purple-soft': '0 4px 20px rgba(124,58,237,0.25)',
        'purple-glow': '0 0 24px rgba(168,85,247,0.35)',
        'btn-primary': '0 6px 20px rgba(124,58,237,0.35)',
      },
    },
  },
  plugins: [],
}
