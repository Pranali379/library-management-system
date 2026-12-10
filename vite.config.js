
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";

  return {
    plugins: [react()],

    // Absolute import path
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },

    // Development server
    server: {
      port: 5173,
      strictPort: true,
    },

    // Production preview
    preview: {
      port: 4173,
      strictPort: true,
    },

    // Asset and build optimization
    build: {
      target: "es2020",
      outDir: "dist",
      assetsDir: "assets",
      assetsInlineLimit: 4096,
      sourcemap: !isProduction,
      chunkSizeWarningLimit: 1000,
    },

    // Keep DevTools available only during development
    devtools: {
      apply: "serve",
    },
  };
});
