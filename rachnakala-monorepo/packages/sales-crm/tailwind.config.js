/** @type {import('tailwindcss').Config} */
const commonConfig = require('@rachnakala/common/dist/styles/tailwind.config');

module.exports = {
  ...commonConfig,
  content: ['./src/**/*.{js,ts,jsx,tsx}', './node_modules/@rachnakala/common/dist/**/*.{js,ts,jsx,tsx}'],
};
