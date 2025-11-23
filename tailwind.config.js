module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(0, 0%, 80%)",
        input: "hsl(0, 0%, 80%)",
        ring: "hsl(19, 100%, 50%)",
        background: "hsl(0, 0%, 90%)",
        foreground: "hsl(0, 0%, 0%)",
        primary: {
          DEFAULT: "hsl(19, 100%, 50%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(19, 100%, 50%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 100%, 40%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(0, 0%, 80%)",
          foreground: "hsl(0, 0%, 20%)",
        },
        accent: {
          DEFAULT: "hsl(0, 0%, 80%)",
          foreground: "hsl(0, 0%, 0%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 90%)",
          foreground: "hsl(0, 0%, 0%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 90%)",
          foreground: "hsl(0, 0%, 0%)",
        },
        success: "hsl(120, 100%, 40%)",
        error: "hsl(0, 100%, 40%)",
        info: "hsl(210, 100%, 50%)",
        warning: "hsl(45, 100%, 50%)",
        "text-primary": "hsl(0, 0%, 0%)",
        "text-secondary": "hsl(0, 0%, 20%)",
      },
      fontFamily: {
        sans: ['"Universal Sans Display"', 'sans-serif'],
        serif: ['"Times New Roman"', 'serif'],
      },
      fontSize: {
        'h1': ['32px', { lineHeight: '1.2', letterSpacing: '0', fontWeight: '450' }],
        'h2': ['24px', { lineHeight: '1.3', letterSpacing: '0', fontWeight: '450' }],
        'body': ['16px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '350' }],
        'caption': ['14px', { lineHeight: '1.4', fontWeight: '350' }],
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      borderRadius: {
        lg: "0px",
        md: "0px",
        sm: "0px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
