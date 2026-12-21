/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Derived strictly from dark logo ribbon (#285050)
        charcoal: {
          950: '#0D1C1C',
          900: '#132727',
          850: '#193333',
          800: '#204040',
          700: '#285050',
        },
        // Derived strictly from logo grey (#808080)
        steel: {
          100: '#F4F6F6',
          200: '#E2E6E6',
          300: '#C8C8C8',
          400: '#A0A0A0',
          500: '#808080',
          600: '#5F6666',
        },
        // Derived strictly from primary logo teal (#208088)
        copper: {
          200: '#B8D8D8',
          300: '#64B2B8',
          400: '#308890',
          500: '#208088',
          600: '#1D6E75',
          700: '#285050',
        },
        petrol: {
          900: '#132727',
          800: '#1C3939',
          700: '#285050',
          600: '#208088',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'steel-grid':
          'linear-gradient(to right, rgba(32,128,136,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(32,128,136,0.08) 1px, transparent 1px)',
        'radial-copper':
          'radial-gradient(circle at 50% 50%, rgba(32,128,136,0.24), transparent 60%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-reverse': 'marquee-reverse 36s linear infinite',
        'pulse-slow': 'pulse-slow 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
