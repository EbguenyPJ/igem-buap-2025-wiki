import path from "path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { stringToSlug } from "./src/utils/stringToSlug";
import tailwindcss from '@tailwindcss/vite'


// https://vitejs.dev/config/
export default () => {
  const env = loadEnv("dev", process.cwd());
  const teamName = env.VITE_TEAM_NAME || "team-slug";
  return defineConfig({
    base: `/${stringToSlug(teamName)}/`,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  });
};
