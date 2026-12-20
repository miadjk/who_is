/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        lavender: "#E0AFFF",
        powder: "#C4D6FF",
        pinkpurple: "#DD68E3",
        deeppurple: "#8866DE",
        blush: "#F8EAF4",
        ink: "#221a35",
        muted: "#5b5170",
        darkbg: "#140f22",
        darkcard: "#1e1633",
        cream: "#FFFCFE",
        offwhite: "#FAF8FF"
      },
      fontFamily: {
        sans: ["var(--font-epilogue)", "system-ui", "sans-serif"],
        heading: ["var(--font-epilogue)", "system-ui", "sans-serif"],
        serif: ["var(--font-baskervville)", "Georgia", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"]
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(136, 102, 222, 0.25)",
        card: "0 8px 30px -8px rgba(136, 102, 222, 0.18)",
        polaroid: "0 1px 2px rgba(34,26,53,0.08), 0 14px 34px -14px rgba(34,26,53,0.35)"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};
