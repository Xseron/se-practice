/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./composables/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0f1117',
        'text-muted': '#7a8599',
        'accent': '#10b981',
        'nda-badge': '#f59e0b',
        'nda-card-bg': '#0d0f14',
        'nda-card-border': 'rgba(16,185,129,0.15)',
        'border-custom': '#1e2433',
      },
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
