import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages 部署在 /<repo>/ 子路径下，构建时由 CI 通过 VITE_BASE_PATH 注入；
  // 本地开发没有该变量时回退到根路径。
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [vue()],
  server: {
    host: "127.0.0.1",
  },
});
