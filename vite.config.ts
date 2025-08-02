import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { stringToSlug } from "./src/utils";

const env = loadEnv("dev", process.cwd());

// https://vite.dev/config/
export default defineConfig({
  base: `/${stringToSlug(env.VITE_TEAM_NAME)}/`,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
