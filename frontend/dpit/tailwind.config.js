/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        antigravity: {
          bg: '#080c14',
          card: 'rgba(15, 23, 42, 0.65)',
          cardBorder: 'rgba(255, 255, 255, 0.09)',
          glowCyan: '#00f3ff',
          glowViolet: '#8b5cf6',
          glowRed: '#ff3366',
          glowGreen: '#10b981',
          glowAmber: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'cyan-glow': '0 0 20px -3px rgba(0, 243, 255, 0.3)',
        'red-glow': '0 0 25px 2px rgba(255, 51, 102, 0.4)',
        'violet-glow': '0 0 20px -3px rgba(139, 92, 246, 0.3)',
      }
    },
  },
  plugins: [],
}
