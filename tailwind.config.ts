/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        paper: "var(--paper)",
        cream: "var(--cream)",
        gold: "var(--gold)",
        "gold-deep": "var(--gold-deep)",
        line: "var(--line)",
        ubari: {
          white: "var(--paper)",
          cream: "var(--cream)",
          sand: "var(--cream)",
          ink: "var(--ink)",
          mute: "var(--ink-soft)",
          muted: "var(--ink-soft)",
          line: "var(--line)",
          gold: "var(--gold)",
          bronze: "var(--gold-deep)",
          amber: "var(--gold)",
          forest: "var(--ink)",
          green: "#25D366",
          "green-hover": "#1DA851",
          paper: "var(--paper)",
          mist: "var(--cream)",
          warm: "var(--cream)",
          clay: "var(--gold)",
          "clay-deep": "var(--gold-deep)",
          moss: "var(--ink)",
          "moss-hover": "var(--ink)",
          "line-strong": "#d5d5d5",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        container: "80rem",
        narrow: "40rem",
        prose: "60ch",
      },
      fontSize: {
        "display-xl": [
          "40px",
          { lineHeight: "1.16", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        "display-lg": [
          "61px",
          { lineHeight: "1.16", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        "display-md": [
          "39px",
          { lineHeight: "1.24", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        "display-sm": [
          "30px",
          { lineHeight: "1.24", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
      },
    },
  },
  plugins: [],
};
