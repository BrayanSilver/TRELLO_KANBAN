import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        trello: {
          blue: '#0079bf',
          'blue-dark': '#026aa7',
          navy: '#172b4d',
          gray: '#5e6c84',
          'gray-light': '#ebecf0',
          'gray-dark': '#091e4224',
        },
      },
    },
  },
  plugins: [],
};

export default config;
