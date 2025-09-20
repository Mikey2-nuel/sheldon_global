/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A2540",     // Navy Blue
        accent: "#FFD700",      // Gold
        background: "#F9FAFB",  // Light Gray
      },
    },
  },
  plugins: [],
};

