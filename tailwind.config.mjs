/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./src/**/*.{astro,html,md,mdx,js,ts}"],
  theme: {
    extend: {
      colors: {
        // tokens en RGB vars + soporte opacidad
        bg: "rgb(var(--bg) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        surf: "rgb(var(--surf) / <alpha-value>)",        // superficies elevadas
        border: "rgb(var(--border) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        pri: "rgb(var(--pri) / <alpha-value>)",
        "pri-fg": "rgb(var(--pri-fg) / <alpha-value>)",  // texto sobre botón primario
        acc: "rgb(var(--acc) / <alpha-value>)"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,.12)"
      }
    }
  },
  plugins: []
};
