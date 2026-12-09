import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import pkg from "./package.json";
import { fileURLToPath } from "node:url";

export default defineConfig({
  // "/app/" for the version served by the website
  base: process.env.VITE_BASE ?? "/",
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [react()],
  // The web build has a second page, the admin hub (served by the server at /admin); the
  // installed app does not carry it
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        ...(process.env.VITE_BASE === "/app/" ? { admin: fileURLToPath(new URL("./admin.html", import.meta.url)) } : {}),
      },
    },
  },
  clearScreen: false,
  server: {
    host: "0.0.0.0",
    port: 4101,
    strictPort: true,
  },
});
