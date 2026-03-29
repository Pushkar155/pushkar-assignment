/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        custombg: "rgb(25,35,51)",
        cu1: "rgb(8,48,136)",
        cu2: "rgb(109,205,176)",
        cu3: "rgb(200,79,20)",
        cu4: "rgb(255,190,98)",
      },
      screens: {
        sm: "640px",
        // => @media (min-width: 640px) { ... }

        md: "768px",
        // => @media (min-width: 768px) { ... }

        lg: "1024px",
        // => @media (min-width: 1024px) { ... }

        xl: "1280px",
        // => @media (min-width: 1280px) { ... }

        "2xl": "1536px",
        // => @media (min-width: 1536px) { ... }
      },

      colors: {
        primary: "#4F46E5",
        secondary: "#1E1B4B",
      },
    },
  },
  plugins: [],
};
