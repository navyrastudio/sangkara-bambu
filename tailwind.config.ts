import type { Config } from "tailwindcss";

const config: Config = {
  // Tailwind v4: Content paths define where Tailwind scans for class names
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Tailwind v4: Use CSS @theme for custom theme extensions
  // All custom colors, fonts, spacing, and animations are now defined in globals.css
  theme: {},
  plugins: [],
};

export default config;
