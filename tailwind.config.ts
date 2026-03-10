import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pine: '#1E3A2D',
          moss: '#2D5A44',
          sage: '#A8B89F',
          stone: '#D7D1C7',
          sand: '#F2ECE1',
          cream: '#FBF9F5',
          bark: '#5A4B3E',
          ink: '#243127'
        }
      },
      boxShadow: {
        soft: '0 18px 45px rgba(35, 49, 39, 0.12)',
        lifted: '0 30px 60px rgba(30, 58, 45, 0.2)'
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem'
      }
    }
  },
  plugins: []
};

export default config;
