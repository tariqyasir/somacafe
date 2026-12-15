/* eslint-disable global-require */
const Color = require('color');

const alpha = (clr, val) => Color(clr).alpha(val).rgb().string();
const lighen = (clr, val) => Color(clr).lighten(val).rgb().string();
const darken = (clr, val) => Color(clr).darken(val).rgb().string();

const spacing = {
  4: '4px',
  8: '8px',
  10: '10px',
  12: '12px',
  13: '13px',
  16: '16px',
  18: '18px',
  20: '20px',
  24: '24px',
  32: '32px',
  40: '40px',
  48: '48px',
};

module.exports = {
  mode: 'jit',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '16px',
    },
    extend: {
      fontFamily: {
        body: ['"Montserrat"', 'sans-serif'],
      },
      backgroundImage: {
        'background-dark': "url('/assets/images/background/background.jpg')",
        'background-dark-mobile':
          "url('/assets/images/background/mobile_bg.jpg')",
        'background-light':
          "url('/assets/images/background/white_background.jpg')",
        'background-light-mobile':
          "url('/assets/images/background/white_background.jpg')",
      },
      transitionProperty: {
        height: 'height',
      },
      colors: {
        white: '#ffffff',
        rose: '#f91880',
        blackblack: '#000000',
        black: '#112633',
        primary: '#0098F8',
        dark: '#112633',
        lightbackground: '#F2F3F4',
        grey: '#7E7E7E',
        lightgrey: '#babcb9',

        'black-lighten': lighen('#323232', 0.3),
        'dark-lighten': lighen('#191919', 0.3),

        'white-darken': darken('#ffffff', 0.01),
        'white-darken-2': darken('#ffffff', 0.2),
        'white-50': alpha('#ffffff', 0.5),
        'white-20': alpha('#ffffff', 0.2),
        'dark-50': alpha('#191919', 0.5),
        'dark-20': alpha('#191919', 0.5),
        'black-50': alpha('#000000', 0.5),
        'black-80': alpha('#000000', 0.8),

        'primary-20': alpha('#0098F8', 0.2),

        'primary-darken': darken('#0098F8', 0.2),

        indigo: '#6574cd',
        purple: '#9561e2',
        pink: '#f66d9b',
        red: '#e3342f',
        orange: '#ffd000',
        yellow: '#ffed4a',
        green: '#38c172',
        teal: '#4dc0b5',
        cyan: '#6cb2eb',
        grayDefault: '#6c757d',
        grayDark: ' #343a40',
        secondary: '#6c757d',
        success: '#38c172',
        info: '#6cb2eb',
        warning: '#ffed4a',
        danger: '#e3342f',
        light: '#f8f9fa',
      },

      spacing,

      boxShadow: {
        primary: '0 0 10px 0 rgba(0, 152, 255, 0.4)',
      },

      fontSize: {
        10: '10px',
        16: '16px',
      },

      borderRadius: {
        4: '4px',
      },
    },
  },
  variants: {},
  plugins: [require('@tailwindcss/line-clamp')],
};
