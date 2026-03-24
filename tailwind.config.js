const { COLORS, SPACING, RADIUS} = require("./src/constants/theme");

/ @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src//*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: { extend: {colors: COLORS, spacing: {'screen-edge': ${SPACING.screenEdge}px}, 
  borderRadius: {'brand': ${RADIUS.brand}px}} }
};