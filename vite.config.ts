import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Turns links to files in public/ into data URIs, so one HTML file holds everything.
const TYPES = { webp: "image/webp", svg: "image/svg+xml", pdf: "application/pdf" };
function inlinePublicFiles(): Plugin {
  const inline = (text: string) =>
    text.replace(/(["'`])\/([\w/-]+)\.(webp|svg|pdf)\1/g, (_, quote, path, ext: keyof typeof TYPES) => {
      const data = readFileSync(`public/${path}.${ext}`).toString("base64");
      return `${quote}data:${TYPES[ext]};base64,${data}${quote}`;
    });
  return {
    name: "inline-public-files",
    enforce: "pre",
    transform: (code, id) => (/\/src\/.*\.tsx?$/.test(id) ? { code: inline(code), map: null } : null),
    transformIndexHtml: { order: "pre", handler: inline },
  };
}

// `npm run build` makes the normal site in dist/.
// `npm run build:streamlit` packs it into the single file that streamlit_app.py shows.
export default defineConfig(({ mode }) =>
  mode === "streamlit"
    ? {
        plugins: [inlinePublicFiles(), react(), viteSingleFile()],
        build: { outDir: "streamlit_site", copyPublicDir: false },
      }
    : { plugins: [react()], build: { chunkSizeWarningLimit: 800 } },
);
