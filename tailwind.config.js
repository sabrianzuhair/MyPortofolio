// Tokens from ../retro_95_geocities_webos/DESIGN.md plus the win-* palette the screens use.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: {
        'win-teal': '#008080',
        'win-silver': '#c0c0c0',
        'win-silver-light': '#dfdfdf',
        'win-silver-dark': '#808080',
        'win-navy': '#000080',
        'win-blue': '#1084d0',
        'win-black': '#000000',
        'win-white': '#ffffff',
        'win-green': '#008000',
        'win-lime': '#00ff00',
        'geo-magenta': '#ff00ff',
        'geo-yellow': '#ffff00',
        surface: '#faf9f9',
        'surface-dim': '#dadada',
        'surface-bright': '#faf9f9',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f4f3f3',
        'surface-container': '#eeeeee',
        'surface-container-high': '#e8e8e8',
        'surface-container-highest': '#e3e2e2',
        'on-surface': '#1a1c1c',
        'on-surface-variant': '#3e4949',
        'inverse-surface': '#2f3131',
        'inverse-on-surface': '#f1f0f0',
        outline: '#6e7979',
        'outline-variant': '#bdc9c8',
        primary: '#006565',
        'on-primary': '#ffffff',
        'primary-container': '#008080',
        'on-primary-container': '#e3fffe',
        secondary: '#4b53bc',
        'on-secondary': '#ffffff',
        'secondary-container': '#8991fe',
        tertiary: '#a200a2',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#cb00cb',
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        background: '#faf9f9',
        'on-background': '#1a1c1c'
      },
      fontFamily: {
        pixel: ['Pixelify Sans', 'monospace'],
        mono: ['Space Mono', 'monospace'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
      },
      fontSize: {
        'headline-xl': ['32px', { lineHeight: '40px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg': ['20px', { lineHeight: '28px', fontWeight: '700' }],
        'headline-sm': ['16px', { lineHeight: '22px', fontWeight: '700' }],
        'title-bar': ['12px', { lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '700' }],
        'body-lg': ['15px', { lineHeight: '22px' }],
        'body-md': ['14px', { lineHeight: '20px' }], // DESIGN.md says 13px; raised to the 14px minimum
        'label-retro': ['11px', { lineHeight: '14px', letterSpacing: '0.05em', fontWeight: '700' }],
        'status-bar': ['11px', { lineHeight: '14px' }]
      },
      spacing: {
        gutter: '0.5rem',
        'gutter-desktop': '1rem',
        margin: '0.75rem',
        'margin-desktop': '1.5rem',
        'space-xs': '0.125rem',
        'space-sm': '0.25rem',
        'space-md': '0.5rem',
        'space-lg': '0.75rem',
        'space-xl': '1rem'
      }
    }
  }
};
