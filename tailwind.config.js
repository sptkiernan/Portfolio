/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#F8F6F2',
          subtle: '#F0EDE7',
          surface: '#FFFFFF',
        },
        border: {
          DEFAULT: '#E5E2DC',
          strong: '#CBC7BF',
        },
        text: {
          DEFAULT: '#1C1917',
          muted: '#6B6460',
          subtle: '#A8A399',
          inverse: '#F8F6F2',
        },
        accent: {
          DEFAULT: '#8B6B3A',
          light: '#F5EDDE',
          dark: '#6B4F27',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(3rem, 8vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '300' }],
        'display-xl':  ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.1',  letterSpacing: '-0.025em', fontWeight: '300' }],
        'display-lg':  ['clamp(1.75rem, 4vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.02em',  fontWeight: '400' }],
        'display-md':  ['clamp(1.375rem, 3vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '400' }],
        'display-sm':  ['clamp(1.125rem, 2vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '500' }],
        'body-lg':     ['1.125rem', { lineHeight: '1.75', letterSpacing: '0' }],
        'body-md':     ['1rem',     { lineHeight: '1.7',  letterSpacing: '0' }],
        'body-sm':     ['0.875rem', { lineHeight: '1.6',  letterSpacing: '0.01em' }],
        'label-lg':    ['0.9375rem', { lineHeight: '1.4', letterSpacing: '0.01em',  fontWeight: '500' }],
        'label-md':    ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.04em',  fontWeight: '500' }],
        'label-sm':    ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.06em',  fontWeight: '600' }],
      },
      spacing: {
        section:    '6rem',
        'section-sm': '4rem',
        'section-lg': '8rem',
      },
      borderRadius: {
        sm:  '4px',
        DEFAULT: '6px',
        md:  '8px',
        lg:  '12px',
        xl:  '16px',
        '2xl': '24px',
      },
      boxShadow: {
        card:     '0 1px 3px rgba(28,25,23,0.08), 0 1px 2px rgba(28,25,23,0.04)',
        elevated: '0 4px 16px rgba(28,25,23,0.08), 0 2px 6px rgba(28,25,23,0.04)',
        hover:    '0 8px 32px rgba(28,25,23,0.12), 0 4px 12px rgba(28,25,23,0.06)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      maxWidth: {
        content: '680px',
        wide:    '1200px',
        section: '1440px',
      },
    },
  },
  plugins: [],
}
