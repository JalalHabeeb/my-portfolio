import type { Config } from "tailwindcss";

// Theme colours are CSS variables (app/globals.css), so one class such as
// `text-ink` works in light, dark and on the blue panel.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: token("page"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
        glow: token("glow"),
        // The accent. Too light for text on grey or blue: use it for dots and
        // for buttons with `text-on-neon`.
        neon: "#FF5F1F",
        "on-neon": "#15191F",
      },
      // Neon hover glow: `shadow-glow` around buttons, `drop-shadow-glow` on
      // text and icons.
      boxShadow: {
        glow: "0 0 6px rgb(255 95 31 / 0.7), 0 0 22px rgb(255 95 31 / 0.55)",
      },
      dropShadow: {
        glow: ["0 0 3px rgb(255 95 31 / 0.6)", "0 0 10px rgb(255 95 31 / 0.6)"],
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
      },
    },
  },
  plugins: [],
  darkMode: "class",
  // Touch screens keep :hover after a tap, which would leave the glow on.
  future: { hoverOnlyWhenSupported: true },
};

export default config;
