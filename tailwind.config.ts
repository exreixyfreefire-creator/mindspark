import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['var(--font-jakarta)', 'var(--font-sinhala-sans)', 'sans-serif'],
        inter: ['var(--font-inter)', 'var(--font-sinhala-sans)', 'sans-serif'],
        poppins: ['var(--font-poppins)', 'var(--font-abhaya)', 'sans-serif'],
        outfit: ['var(--font-outfit)', 'var(--font-sinhala-serif)', 'serif'],
        monoStudy: ['var(--font-jetbrains)', 'var(--font-sinhala-sans)', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(15, 23, 42, 0.12)',
        'glass-dark': '0 12px 40px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
