import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    // Reset default colors — only brand colors allowed
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      black: '#000000',
      brand: {
        900: '#0D1D42',
        800: '#2449B5',
        700: '#2E5BD0',
      },
      accent: {
        600: '#5E66B8',
        100: '#ECEEFB',
      },
      surface: {
        DEFAULT: '#FFFFFF',
        50: '#F6F9FF',
        100: '#EDF3FF',
        warm: '#F5F1E8',
      },
      border: {
        light: '#E2E8F5',
      },
      ink: {
        primary: '#0D1D42',
        body: '#182338',
        secondary: '#4F5F78',
        muted: '#6E7F99',
      },
    },
    extend: {
      fontFamily: {
        manrope: ['var(--font-manrope)', 'sans-serif'],
      },
      fontSize: {
        'display-1': ['56px', { lineHeight: '1.2', fontWeight: '600' }],
        'display-2': ['44px', { lineHeight: '1.2', fontWeight: '600' }],
        'display-3': ['32px', { lineHeight: '1.3', fontWeight: '600' }],
        'display-4': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-base': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.6', fontWeight: '400' }],
        'label': ['13px', { lineHeight: '1.4', fontWeight: '500', letterSpacing: '0.04em' }],
      },
      maxWidth: {
        container: '1440px',
        content: '1280px',
        prose: '720px',
      },
      screens: {
        xs: '390px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },
      borderRadius: {
        btn: '10px',
        card: '12px',
        'card-lg': '16px',
      },
    },
  },
  plugins: [],
}

export default config
