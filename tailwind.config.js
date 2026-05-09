/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: 'hsl(var(--primary))',
        'primary-foreground': 'hsl(var(--primary-foreground))',
        secondary: 'hsl(var(--secondary))',
        'secondary-foreground': 'hsl(var(--secondary-foreground))',
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        border: 'hsl(var(--border))',
        card: 'hsl(var(--card))',
        accent: 'hsl(var(--accent))',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
      },
      fontSize: {
        'hero': '5rem',
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        wide: '0.025em',
      },
      animation: {
        'shine': 'shine 3s linear infinite',
        'pulse-border': 'pulse-border 2s ease-in-out infinite',
      },
      keyframes: {
        shine: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'pulse-border': {
          '0%, 100%': { borderColor: 'rgba(100, 206, 251, 0.3)' },
          '50%': { borderColor: 'rgba(100, 206, 251, 0.8)' },
        },
      },
      backdropBlur: {
        glass: '10px',
      },
    },
  },
  plugins: [],
}
