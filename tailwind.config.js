// tailwind.config.js
// eslint-disable-next-line @typescript-eslint/no-require-imports
const {heroui} = require("@heroui/theme");

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        // single component styles
        "./node_modules/@heroui/theme/dist/components/spinner.js",
    ],
    theme: {
        extend: {},
    },
    plugins: [heroui()],
};