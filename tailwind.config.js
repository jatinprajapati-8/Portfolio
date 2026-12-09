/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "SF Pro Display", "Inter", "Arial"],
      },
      colors: {
        bg: "rgb(var(--bg))",
        fg: "rgb(var(--fg))",
        muted: "rgb(var(--muted))",
        danger: "rgb(var(--danger))",
        line: "rgb(var(--line))",
        card: "rgb(var(--card))",
        card2: "rgb(var(--card2))",
        accent: "rgb(var(--accent))",
        "accent-hover": "rgb(var(--accent-hover))",
      },
    },
  },
  plugins: [],
};
