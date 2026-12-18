import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
// add proxy to avert CORS error in development
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "https://nominatim.openstreetmap.org", // third party API base URL
        changeOrigin: true, // updates Host header to match target
        rewrite: (path) => path.replace(/^\/api/, ""), // removes "/api" from path before sending
      },
    },
  },
});
