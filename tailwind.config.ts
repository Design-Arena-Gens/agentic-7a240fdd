import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8f1',
          100: '#d9f0e1',
          200: '#b5e1c4',
          300: '#8fd3a6',
          400: '#6bc489',
          500: '#4db86f',
          600: '#3b9457',
          700: '#2d7142',
          800: '#1e4d2c',
          900: '#0f2616'
        }
      },
      dropShadow: {
        glow: '0 0 25px rgba(77, 184, 111, 0.55)',
      }
    },
  },
  plugins: [],
}
export default config
