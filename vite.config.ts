import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
// add proxy to avert CORS error in development
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
