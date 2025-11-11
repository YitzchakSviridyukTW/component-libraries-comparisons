/** @param {string} token */
const colorScale = (token) =>
  Object.fromEntries(
    ['0', '50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'].map(
      (step) => [step, `rgb(var(--color-${token}-${step}) / <alpha-value>)`],
    ),
  );

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './.storybook/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    // and sometimes node_modules for gluestack if they ship tw classes:
    './node_modules/@gluestack-ui/**/*.{js,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  important: 'html',
  theme: {
    extend: {
      colors: {
        primary: colorScale('primary'),
        secondary: colorScale('secondary'),
        success: colorScale('success'),
        error: colorScale('error'),
        warning: colorScale('warning'),
        info: colorScale('info'),
        typography: colorScale('typography'),
        outline: colorScale('outline'),
        background: colorScale('background'),
        indicator: {
          primary: `rgb(var(--color-indicator-primary) / <alpha-value>)`,
          info: `rgb(var(--color-indicator-info) / <alpha-value>)`,
          error: `rgb(var(--color-indicator-error) / <alpha-value>)`,
        },
      },
    },
  },
};
