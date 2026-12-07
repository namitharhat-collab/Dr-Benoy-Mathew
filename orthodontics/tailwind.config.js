/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./thank-you.html",
    "./src/**/*.jsx",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f1',
          100: '#ffe1e1',
          200: '#ffc7c7',
          300: '#ffa0a0',
          400: '#ff6666',
          500: '#e61919', // Primary brand red matching Dr. Benoy Mathew logo
          600: '#cc0e0e',
          700: '#aa0a0a',
        },
        charcoal: {
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617', // Secondary brand dark matching "Orthodontist" & tooth outline
        },
        clinic: {
          cream: '#FDFCFA',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(15, 23, 42, 0.05)',
        'soft-md': '0 8px 24px -4px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 16px 36px -6px rgba(15, 23, 42, 0.1)',
        'soft-xl': '0 24px 48px -12px rgba(15, 23, 42, 0.14)',
        'brand-glow': '0 10px 25px -5px rgba(230, 25, 25, 0.35)',
      }
    },
  },
  plugins: [],
}
