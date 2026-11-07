import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/proxy/bongda": {
        target: "https://bongda.com.vn",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/proxy\/bongda/, ""),
      },
    },
  },
});