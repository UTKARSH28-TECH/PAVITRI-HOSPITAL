import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        mist: '#f8fbff',
        line: '#d9e6f2',
        brand: {
          50: '#eef8ff',
          100: '#d8f0ff',
          200: '#b3e2ff',
          300: '#7cc6ff',
          400: '#3ca7ff',
          500: '#0f82ff',
          600: '#0a68db',
          700: '#0e56b1',
          800: '#11498f',
          900: '#123e78'
        },
        teal: {
          50: '#ecfffd',
          100: '#cff9f6',
          200: '#9cefe8',
          300: '#65e0d6',
          400: '#32c9be',
          500: '#17a6a0',
          600: '#13847f',
          700: '#166963',
          800: '#195652',
          900: '#184744'
        }
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.08)',
        glow: '0 20px 60px rgba(15, 130, 255, 0.15)'
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 1px 1px, rgba(15,130,255,0.12) 1px, transparent 0)'
      },
      animation: {
        float: 'float 10s ease-in-out infinite',
        pulseSoft: 'pulseSoft 6s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.95' }
        }
      }
    }
  },
  plugins: []
};

export default config;