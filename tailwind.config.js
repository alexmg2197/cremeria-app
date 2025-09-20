/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: '#1B4332',
          secondary: '#40916C',
          background: '#F0EFEB',
          accent: '#FFBA08',
          darkText: '#212529',
        },
      },
    },
    plugins: [],
  }
  