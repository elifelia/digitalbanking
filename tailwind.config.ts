import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef7ff',
          100: '#d9edff',
          200: '#b9dcff',
          300: '#8cc6ff',
          400: '#5ca8ff',
          500: '#2f85ff',
          600: '#1867e6',
          700: '#134fba',
          800: '#114297',
          900: '#122f69'
        },
        accent: '#11d69a',
        ink: '#0b1220',
        muted: '#6b778d',
        surface: '#0f1729'
      },
      boxShadow: {
        card: '0 8px 30px rgba(0, 0, 0, 0.12)'
      }
    },
  },
  plugins: [],
}
export default config


