/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce5f2',
          200: '#bccce6',
          300: '#8faad4',
          400: '#5b81bd',
          500: '#3760a3',
          600: '#274986',
          700: '#1e3a6e',
          800: '#162d56',
          900: '#0f2040',
          950: '#09142b',
        },
        brand: {
          green: '#10b981',
          greenDark: '#059669',
          greenLight: '#ecfdf5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(15, 32, 64, 0.08)',
        card: '0 10px 35px -10px rgba(15, 32, 64, 0.1)',
      },
    },
  },
  plugins: [],
}
