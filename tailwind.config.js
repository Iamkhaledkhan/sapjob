export default {
  content: [],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(227, 96%, 15%)',
          foreground: 'hsl(0, 0%, 100%)',
        },
        secondary: {
          DEFAULT: 'hsl(214, 90%, 44%)',
          foreground: 'hsl(0, 0%, 100%)',
        },
        accent: {
          DEFAULT: 'hsl(170, 100%, 37%)',
          foreground: 'hsl(0, 0%, 100%)',
        },
        background: 'hsl(216, 33%, 97%)',
        foreground: 'hsl(220, 13%, 18%)',
        card: 'hsl(0, 0%, 100%)',
        muted: {
          DEFAULT: 'hsl(220, 13%, 91%)',
          foreground: 'hsl(220, 9%, 46%)',
        },
        border: 'hsl(220, 13%, 91%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.375rem',
      },
    },
  },
  plugins: [],
}
