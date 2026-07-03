import { colors } from './src/color/colors.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,jsx,mdx,html}",
    "./src/components/**/*.{js,jsx,mdx,html}",
    "./src/app/**/*.{js,jsx,mdx,html}",
  ],
  theme: {
    extend: {
      colors: {
        // Map the colors configuration to Tailwind classes
        primary: colors.primary,
        secondary: colors.secondary,
        background: colors.background,
        text: colors.text,
        border: colors.border,
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};
