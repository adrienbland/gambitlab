import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import pkg from "./package.json";

export default defineConfig({
  // "/app/" for the version served by the website
  base: process.env.VITE_BASE ?? "/",
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [react()],
  clearScreen: false,
  server: {
    host: "0.0.0.0",
    port: 4101,
    strictPort: true,
  },
});
