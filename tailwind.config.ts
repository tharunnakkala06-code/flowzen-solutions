/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        zen: {
          base: '#050A13',
          surface: '#0D1525',
          'surface-2': '#111D35',
          accent: '#2F80FF',
          'accent-light': '#63C5FF',
          'text-primary': '#F8FAFC',
          'text-secondary': '#94A3B8',
          'text-muted': '#64748B',
          border: 'rgba(255,255,255,0.08)',
        },
      },
      fontFamily: {
        outfit: ['var(--font-outfit)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-zen': 'linear-gradient(135deg, #63C5FF 0%, #2F80FF 100%)',
        'gradient-zen-vertical': 'linear-gradient(180deg, #63C5FF 0%, #2F80FF 100%)',
        'gradient-dark': 'linear-gradient(180deg, #050A13 0%, #0D1525 100%)',
        'gradient-radial-blue': 'radial-gradient(ellipse at center, rgba(47,128,255,0.15) 0%, transparent 70%)',
        'gradient-radial-accent': 'radial-gradient(ellipse at 50% 50%, rgba(99,197,255,0.08) 0%, transparent 60%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-slower': 'float 12s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'grid-flow': 'gridFlow 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(47,128,255,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(47,128,255,0.6)' },
        },
        gridFlow: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(80px)' },
        },
      },
      boxShadow: {
        'zen': '0 0 0 1px rgba(47,128,255,0.2), 0 4px 24px rgba(47,128,255,0.08)',
        'zen-hover': '0 0 0 1px rgba(47,128,255,0.4), 0 8px 40px rgba(47,128,255,0.15)',
        'zen-glow': '0 0 40px rgba(47,128,255,0.25)',
        'zen-card': '0 1px 0 rgba(255,255,255,0.06) inset, 0 0 0 1px rgba(255,255,255,0.06)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
