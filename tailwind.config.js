/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        accent: 'hsl(45, 95%, 55%)',
        primary: 'hsl(280, 85%, 60%)',
        surface: 'hsl(240, 10%, 8%)',
        border: 'hsl(240, 10%, 12%)',
        muted: 'hsl(240, 10%, 40%)',
        'muted-foreground': 'hsl(240, 10%, 60%)',
        foreground: 'hsl(0, 0%, 98%)',
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
      },
      spacing: {
        lg: '20px',
        md: '12px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 8px 24px hsla(280, 85%, 60%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px hsla(280, 85%, 60%, 0.3)' },
          '50%': { boxShadow: '0 0 40px hsla(280, 85%, 60%, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}