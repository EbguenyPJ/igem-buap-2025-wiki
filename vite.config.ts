import path from "path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { stringToSlug } from "./src/utils/stringToSlug";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default () => {
  const env = loadEnv("dev", process.cwd());
  const teamName = env.VITE_TEAM_NAME || "buap-puebla";
  return defineConfig({
    base: `/${stringToSlug(teamName)}/`,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      proxy: {
        '/api/igem': {
          target: 'https://api.igem.org',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/igem/, ''),
          secure: true,
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'iGEM-BUAP-Puebla/1.0'
          }
        }
      }
    },
    build: {
      // Optimize chunk size
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu', '@radix-ui/react-tabs'],
          },
        },
      },
      // Increase chunk size warning limit
      chunkSizeWarningLimit: 1000,
      // Optimize assets
      assetsInlineLimit: 4096, // Inline assets smaller than 4kb
    },
  });
};
