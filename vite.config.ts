import path from "path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { stringToSlug } from "./src/utils/stringToSlug";
import tailwindcss from "@tailwindcss/vite";
import tochtliChatPlugin from "./tochtli/chat-plugin.mjs";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Prefijo "" para leer TODAS las variables del .env (incluida ANTHROPIC_API_KEY,
  // que NO lleva prefijo VITE_ para que nunca se incluya en el bundle del navegador).
  const env = loadEnv(mode, process.cwd(), "");
  const teamName = env.VITE_TEAM_NAME || "buap-puebla";

  return {
    base: `/${stringToSlug(teamName)}/`,
    plugins: [
      react(),
      tailwindcss(),
      // La API key solo se usa en el proceso del servidor de desarrollo (Node),
      // nunca se expone al cliente.
      tochtliChatPlugin({
        apiKey: env.ANTHROPIC_API_KEY,
        model: env.TOCHTLI_MODEL || "claude-haiku-4-5",
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      proxy: {
        "/api/igem": {
          target: "https://api.igem.org",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/igem/, ""),
          secure: true,
          headers: {
            Accept: "application/json",
            "User-Agent": "iGEM-BUAP-Puebla/1.0",
          },
        },
      },
    },
    build: {
      // Optimize chunk size
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"],
            ui: ["@radix-ui/react-dialog", "@radix-ui/react-dropdown-menu", "@radix-ui/react-tabs"],
          },
        },
      },
      // Increase chunk size warning limit
      chunkSizeWarningLimit: 1000,
      // Optimize assets
      assetsInlineLimit: 4096, // Inline assets smaller than 4kb
    },
  };
});
