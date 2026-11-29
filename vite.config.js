import { defineConfig } from "vite";

export default defineConfig({
  root: "site",
  server: { host: "127.0.0.1", port: 4300, strictPort: true },
  build: { outDir: "../dist", emptyOutDir: true },
  test: {
    environment: "jsdom",
    include: ["test/**/*.test.js"],
  },
});
