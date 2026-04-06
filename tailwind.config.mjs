/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#ffffff',
          secondary: '#f8fafc',
          muted: '#f1f5f9',
          darkest: '#f1f5f9',
        },
        brand: {
          DEFAULT: '#4a4fa3',
          light: '#5a5fb2',
          dark: '#3f448f',
          dim: '#35398a',
        },
        text: {
          primary: '#0f172a',
          body: '#334155',
          secondary: '#475569',
          muted: '#94a3b8',
          faint: '#cbd5e1',
        },
        border: {
          DEFAULT: '#e2e8f0',
          strong: '#cbd5e1',
        },
      },
    },
  },
  plugins: [],
};
