import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

const config: Config = {
  darkMode: ['class'],
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '2rem',
        lg: '3rem',
        xl: '4rem',
      },
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        'amber-brand': {
          DEFAULT: '#C68B2C',
          hover: '#B07922',
          light: '#FDF8EF',
        },
        charcoal: {
          DEFAULT: '#2B2B2B',
          dark: '#1E1E1E',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F8F9FA',
        },
        'neutral-copy': '#666666',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Montserrat"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      transitionTimingFunction: {
        're9-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(30, 30, 30, 0.04), 0 8px 24px -10px rgba(30, 30, 30, 0.08)',
        'card-hover': '0 4px 10px -2px rgba(30, 30, 30, 0.06), 0 22px 44px -16px rgba(30, 30, 30, 0.16)',
        search: '0 4px 12px -2px rgba(30, 30, 30, 0.08), 0 24px 56px -14px rgba(18, 18, 18, 0.28)',
        modal: '0 10px 24px -6px rgba(18, 18, 18, 0.18), 0 32px 72px -18px rgba(18, 18, 18, 0.36)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.45s ease-out forwards',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
