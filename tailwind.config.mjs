/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,md,mdx,js,ts}"],
  theme: {
    extend: {
      colors: {
        bg: "#0f172a",
        card: "#111827",
        pri: "#3b82f6",
        acc: "#10b981"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,.12)"
      }
    }
  },
  plugins: []
};
