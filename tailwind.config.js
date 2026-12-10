/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'forest-green': '#263B35',
        'sage-green': '#A8B8A0',
        'warm-beige': '#F3EFE6',
        'charcoal': '#343434',
        'primary': '#263B35',
        'on-primary': '#FFFFFF',
        'primary-hover': '#1F342F',
        'primary-container': '#D0E8DF',
        'on-primary-container': '#0A1F1A',
        'secondary': '#A8B8A0',
        'on-secondary': '#121F0F',
        'secondary-container': '#E5F6DC',
        'on-secondary-container': '#263423',
        'surface': '#F3EFE6',
        'surface-card': '#FEFCF8',
        'surface-subtle': '#E6E2D9',
        'on-surface': '#343434',
        'on-surface-muted': '#605E58',
        'outline': '#CAC6BE',
        'outline-subtle': '#E6E2D9',
      },
      fontFamily: {
        'display': ['"Poppins"', 'sans-serif'],
        'headline': ['"Poppins"', 'sans-serif'],
        'title': ['"Poppins"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'],
        'label': ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
