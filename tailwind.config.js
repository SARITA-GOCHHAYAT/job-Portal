/** @type {import('tailwindcss').Config} */
export default {
   content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
  colors: {
    primary: "#6366f1",   // Indigo
    secondary: "#14b8a6", // Teal
    accent: "#f59e0b",    // Amber
    dark: "#0f172a",      // Navy
    light: "#f8fafc",     // Soft white
  },
  boxShadow: {
    soft: "0 4px 12px rgba(0,0,0,0.08)",
    neumorph: "7px 7px 15px #b8b9be, -7px -7px 15px #ffffff",
  },
  borderRadius: {
    smooth: "1.25rem",
  },
  transitionTimingFunction: {
    smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
}

  },
  plugins: [ require('@tailwindcss/forms'),
  require('@tailwindcss/typography'),
  require('@tailwindcss/aspect-ratio'),],
}

