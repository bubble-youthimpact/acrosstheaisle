import fs from "node:fs";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const has = (path: string): boolean => fs.existsSync(fileURLToPath(new URL(path, import.meta.url)));

// BUILD_ID is set only by the app test, to pretend the installed app is old and check that it updates itself.
const buildId = Number(process.env["BUILD_ID"] ?? Math.floor(Date.now() / 1000));

export default defineConfig({
  plugins: [
    {
      name: "build-id",
      generateBundle() {
        this.emitFile({ type: "asset", fileName: "build.json", source: JSON.stringify({ build: buildId }) });
      },
    },
    tanstackRouter({ target: "react", autoCodeSplitting: false }), react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  // The lessons section switches itself on once all 15 PDFs are in public/lessons.
  define: {
    __BUILD_ID__: String(buildId),
    __HAS_LESSONS__: JSON.stringify(Array.from({ length: 15 }, (_, i) => `./public/lessons/module-${String(i + 1).padStart(2, "0")}.pdf`).every(has)),
    __APP_VERSION__: JSON.stringify(JSON.parse(fs.readFileSync(new URL("./package.json", import.meta.url), "utf8")).version),
  },
  build: { target: "chrome87", chunkSizeWarningLimit: 2000 },
});
