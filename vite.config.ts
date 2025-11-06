// vite.config.ts
import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./", // <- poner /acured/ para subirlo en cpanel
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
});
