import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { agentReady } from "./vite.agent.js";
import { uploadApi } from "./vite.upload.js";

const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy":
    "default-src 'self'; img-src 'self' data:; media-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self' https://script.google.com https://script.googleusercontent.com; object-src 'none'; base-uri 'self'; form-action 'self'",
};

function withUpload(server, password) {
  server.middlewares.use(uploadApi(process.cwd(), password));
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const password = env.UPLOAD_PASSWORD ?? "";

  return {
    plugins: [
      react(),
      agentReady(),
      {
        name: "upload-api",
        configureServer(server) {
          withUpload(server, password);
        },
        configurePreviewServer(server) {
          withUpload(server, password);
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/react-dom")) return "react";
            if (id.includes("node_modules/react-router")) return "react";
            if (id.includes("node_modules/react")) return "react";
          },
        },
      },
    },
    preview: {
      headers: securityHeaders,
    },
  };
});
