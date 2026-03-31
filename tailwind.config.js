/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#060b12',
        panel: '#0d1624',
        panelAlt: '#131f31',
        line: '#20314a',
        bull: '#00f5a0',
        bear: '#ff5468',
        amber: '#ffbf5f',
        cyan: '#3ee7ff',
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(62, 231, 255, 0.15), 0 0 24px rgba(0, 245, 160, 0.08)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(62, 231, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(62, 231, 255, 0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
