import { fileURLToPath, URL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

function staticApiPlugin() {
  const apiDataDir = path.resolve(process.cwd(), "api", "data");
  const apiFilesDir = path.resolve(process.cwd(), "api", "files");

  const mimeTypes = {
    ".pdf": "application/pdf",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
  };

  function serveFolder(middlewares, routePrefix, baseDir) {
    middlewares.use(routePrefix, (req, res, next) => {
      const rawName = (req.url || "").split("?")[0].replace(/^\/+/, "");
      const cleanName = decodeURIComponent(rawName);
      if (!cleanName || cleanName.includes("..")) return next();
      const filePath = path.join(baseDir, cleanName);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.setHeader("Content-Type", mimeTypes[ext] || "application/octet-stream");
        fs.createReadStream(filePath).pipe(res);
        return;
      }
      next();
    });
  }

  function copyFolder(srcDir, destDir) {
    if (!fs.existsSync(srcDir)) return;
    fs.mkdirSync(destDir, { recursive: true });
    for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
      const srcPath = path.join(srcDir, entry.name);
      const destPath = path.join(destDir, entry.name);
      if (entry.isDirectory()) {
        copyFolder(srcPath, destPath);
      } else if (entry.isFile()) {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }

  return {
    name: "static-api-assets",
    configureServer(server) {
      serveFolder(server.middlewares, "/api/data", apiDataDir);
      serveFolder(server.middlewares, "/api/files", apiFilesDir);
    },
    writeBundle(options) {
      const outDir = options.dir || path.resolve(process.cwd(), "dist");
      copyFolder(apiDataDir, path.join(outDir, "api", "data"));
      copyFolder(apiFilesDir, path.join(outDir, "api", "files"));
    },
  };
}

export default defineConfig({
  plugins: [vue(), staticApiPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    watch: {
      awaitWriteFinish: {
        stabilityThreshold: 300,
        pollInterval: 100,
      },
    },
  },
});
