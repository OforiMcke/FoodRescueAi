import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Switch the minifier from 'esbuild' to 'terser'
    minify: "terser",
  },
});
