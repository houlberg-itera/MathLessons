import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        brand: {
          blue: '#4A90E2',
          purple: '#7B68EE',
        },
        
        // Semantic colors
        success: '#4CAF50',
        error: '#E53935',
        warning: '#FF9800',
        info: '#2196F3',
        
        // Grade-specific color schemes
        grade1: {
          primary: '#FF6B9D',
          secondary: '#FFE66D',
          accent: '#95E1D3',
          bg: '#FFF8F3',
        },
        // Nordic Grade 1 Design
        grade1Nordic: {
          blue: '#8FB9D9',      // Soft Nordic sky/water
          sand: '#E8DCC4',      // Warm sand/wood tones
          green: '#A8C5A6',     // Nordic forests and moss
          coral: '#E6A89C',     // Gentle warmth, sunset glow
          snow: '#F9F8F6',      // Background, winter snow
          charcoal: '#4A4A4A',  // Text primary
          mist: '#D8D8D8',      // Borders, dividers
          stone: '#989898',     // Secondary text
          ice: '#D4E8F0',       // Subtle accents
          birch: '#FDFCFB',     // Card backgrounds
        },
        grade2: {
          primary: '#A8E6CF',
          secondary: '#FFD93D',
          accent: '#6BCF7F',
          bg: '#F8FCF9',
        },
        grade3: {
          primary: '#6C5CE7',
          secondary: '#FFA502',
          accent: '#FF6348',
          bg: '#F9F7FF',
        },
        grade4: {
          primary: '#4ECDC4',
          secondary: '#45B7D1',
          accent: '#F7B731',
          bg: '#F0FBFF',
        },
        grade5: {
          primary: '#5F27CD',
          secondary: '#00D2D3',
          accent: '#1DD1A1',
          bg: '#F5F3FF',
        },
      },
      fontFamily: {
        display: ['var(--font-inter)', 'var(--font-fredoka)', 'Poppins', 'Segoe UI', 'sans-serif'],
        body: ['var(--font-inter)', 'var(--font-quicksand)', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        math: ['var(--font-comic-neue)', 'Arial Rounded MT Bold', 'Varela Round', 'sans-serif'],
        number: ['var(--font-nunito)', 'Monaco', 'Courier New', 'monospace'],
      },
      borderRadius: {
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'float': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shake': 'shake 0.5s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-10px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};

export default config;
