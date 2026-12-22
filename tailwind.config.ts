import type { Config } from 'tailwindcss';

/**
 * "Stdout" design system.
 * Headings and labels in Manrope, long-form reading in Noto Serif. Persona
 * themes swap the headline face through `--font-headline`.
 */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Structural chrome: titles, headings, brand, labels
        headline: ['var(--font-headline)', 'Manrope', 'sans-serif'],
        label: ['Manrope', 'sans-serif'],
        sans: ['Manrope', 'sans-serif'],
        // The writing: body copy, quotes, descriptions
        body: ['"Noto Serif"', 'serif'],
        serif: ['"Noto Serif"', 'serif'],
      },
      // Every colour is an "R G B" channel variable set per theme in index.css.
      colors: {
        background: 'rgb(var(--bg) / <alpha-value>)',
        primary: 'rgb(var(--primary) / <alpha-value>)',
        'on-primary': 'rgb(var(--on-primary) / <alpha-value>)',

        // Surfaces, from the page outwards
        'surface-container-low': 'rgb(var(--surface-low) / <alpha-value>)',
        'surface-container': 'rgb(var(--surface) / <alpha-value>)',
        'surface-container-high': 'rgb(var(--surface-high) / <alpha-value>)',
        'surface-container-highest': 'rgb(var(--surface-highest) / <alpha-value>)',

        // Text and lines
        'on-background': 'rgb(var(--on-surface) / <alpha-value>)',
        'on-surface': 'rgb(var(--on-surface) / <alpha-value>)',
        'on-surface-variant': 'rgb(var(--on-surface-variant) / <alpha-value>)',
        outline: 'rgb(var(--outline) / <alpha-value>)',
        'outline-variant': 'rgb(var(--outline-variant) / <alpha-value>)',

        // Diff stats
        added: 'rgb(var(--added) / <alpha-value>)',
        removed: 'rgb(var(--removed) / <alpha-value>)',
      },
      borderRadius: {
        // Upgraded from sharp 0.25rem to generous 1rem for a smoother, curvier feel.
        soft: '1rem',
        // Card and button shape belong to the theme (see themes.css).
        card: 'var(--radius-card)',
        btn: 'var(--radius-btn)',
        curvy: '1.5rem',
      },
      transitionTimingFunction: {
        // Custom smooth deceleration & playful spring overshoot curves.
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      boxShadow: {
        soft: '0 12px 30px rgb(0 0 0 / 0.18)',
        floating: '0 24px 48px rgb(0 0 0 / 0.24)',
      },
      letterSpacing: {
        label: '0.2em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Pop-in used by the puzzle "solved" overlay and hint text.
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        // Single 360° spin for the "new puzzle" refresh icon.
        'spin-once': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'pop-in': 'pop-in 0.2s ease-out forwards',
        'spin-once': 'spin-once 0.5s ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
