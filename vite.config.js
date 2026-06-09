import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import fs from "fs";
import path from "path";
import pkg from "./package.json";

export default defineConfig({
  plugins: [
    tailwindcss(),
    vue(),
    {
      name: "generate-version",
      closeBundle() {
        const versionData = {
          version: pkg.version,
        };
        const dir = path.resolve(__dirname, "dist");
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(
          path.resolve(dir, "version.json"),
          JSON.stringify(versionData, null, 2),
        );
      },
    },
  ],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, "src/main.js"),
      name: "SuratPernyataanRIWidget",
      formats: ["iife"],
      fileName: () => "surat-pernyataan-ri-widget.iife.js",
    },
    rollupOptions: {
      output: {
        // Modifikasi di sini untuk memastikan nama file CSS tepat sasaran
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".css")) {
            return "surat-pernyataan-ri-widget.css";
          }
          return "[name].[ext]";
        },
      },
    },
  },
});
