/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(214 42% 97%)',
        accent: 'hsl(210 60% 38%)',
        primary: 'hsl(222 47.2% 11.2%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(210 40% 12%)',
        'text-secondary': 'hsl(222 10% 46%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '5px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 12%, 0.08)',
        'modal': '0 8px 24px hsla(210, 40%, 12%, 0.12)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 200ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}