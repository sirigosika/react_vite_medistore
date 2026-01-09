/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          primary: '#2563eb',
          'primary-dark': '#1e40af',
          'primary-light': '#3b82f6',
          secondary: '#10b981',
          'secondary-dark': '#059669',
          'secondary-light': '#34d399',
          danger: '#ef4444',
          'danger-dark': '#dc2626',
          warning: '#f59e0b',
          'warning-dark': '#d97706',
          accent: '#8b5cf6',
          'accent-dark': '#7c3aed',
        }
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.2)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
