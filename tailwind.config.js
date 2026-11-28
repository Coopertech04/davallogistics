/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#061D3A',
        brand: {
          DEFAULT: '#08428C',
          hover: '#0B56AA',
        },
        charcoal: '#202936',
        'cool-grey': '#F1F4F8',
        'silver-blue': '#AAB8C8',
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(6,29,58,0.04), 0 8px 24px rgba(6,29,58,0.06)',
        'card-hover': '0 4px 8px rgba(6,29,58,0.06), 0 16px 40px rgba(6,29,58,0.12)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};
