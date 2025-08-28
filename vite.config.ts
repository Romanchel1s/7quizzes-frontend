/// <reference types="vitest" />
/// <reference types="vite/client" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import svgr from "vite-plugin-svgr";


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [svgr() ,react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["src/test/vitest.setup.ts"],
  },
  resolve: {
    alias: {
      src: "/src",
    },
  },
});
