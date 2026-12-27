import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Permite pré-visualizações em hosts externos (ex.: ambiente de revisão).
    allowedHosts: true,
    // Os pedidos a /api vão para o servidor (pasta `servidor/`, npm run dev).
    proxy: { "/api": "http://127.0.0.1:3001" },
  },
});
