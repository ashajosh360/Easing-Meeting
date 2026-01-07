/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", // gray-800
        input: "var(--color-input)", // gray-400
        ring: "var(--color-ring)", // black
        background: "var(--color-background)", // gray-500
        foreground: "var(--color-foreground)", // black
        primary: {
          DEFAULT: "var(--color-primary)", // black
          foreground: "var(--color-primary-foreground)", // white
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", // gray-500
          foreground: "var(--color-secondary-foreground)", // black
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", // red-700
          foreground: "var(--color-destructive-foreground)", // white
        },
        muted: {
          DEFAULT: "var(--color-muted)", // gray-500
          foreground: "var(--color-muted-foreground)", // gray-800
        },
        accent: {
          DEFAULT: "var(--color-accent)", // red-700
          foreground: "var(--color-accent-foreground)", // white
        },
        popover: {
          DEFAULT: "var(--color-popover)", // gray-400
          foreground: "var(--color-popover-foreground)", // black
        },
        card: {
          DEFAULT: "var(--color-card)", // gray-400
          foreground: "var(--color-card-foreground)", // black
        },
        success: {
          DEFAULT: "var(--color-success)", // green-800
          foreground: "var(--color-success-foreground)", // white
        },
        warning: {
          DEFAULT: "var(--color-warning)", // orange-600
          foreground: "var(--color-warning-foreground)", // white
        },
        error: {
          DEFAULT: "var(--color-error)", // red-700
          foreground: "var(--color-error-foreground)", // white
        },
      },
      borderRadius: {
        lg: "0px",
        md: "0px",
        sm: "0px",
      },
      fontFamily: {
        'heading': ['Roboto Slab', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
        'data': ['Space Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'brutalist': '4px 4px 0px rgba(0, 0, 0, 0.3)',
        'brutalist-sm': '2px 2px 0px rgba(0, 0, 0, 0.3)',
        'brutalist-lg': '6px 6px 0px rgba(0, 0, 0, 0.3)',
      },
      animation: {
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scale-press': 'scalePress 150ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        scalePress: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(0.98)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      zIndex: {
        '100': '100',
        '150': '150',
        '200': '200',
        '210': '210',
        '220': '220',
        '300': '300',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}