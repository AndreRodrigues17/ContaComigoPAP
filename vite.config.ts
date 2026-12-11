import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Permite pré-visualizações em hosts externos (ex.: ambiente de revisão).
    allowedHosts: true,
  },
});
