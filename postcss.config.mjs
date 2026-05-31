/**
 * PostCSS Configuration untuk Tailwind CSS v4
 * 
 * @tailwindcss/postcss adalah plugin PostCSS resmi Tailwind v4
 * yang menangani:
 * - Pemrosesan @import "tailwindcss"
 * - Pemrosesan @source untuk content scanning
 * - Pemrosesan @theme untuk custom tokens
 * - Generate CSS utilities dari Tailwind
 */

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
