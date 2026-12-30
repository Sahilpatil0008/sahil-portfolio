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

// GitHub Pages serves the site from a subfolder, so links to public/ must be relative.
const SITE = "https://sahilpatil0008.github.io/sahil-portfolio/";
function githubPages(): Plugin {
  return {
    name: "github-pages",
    enforce: "pre",
    transform: (code, id) =>
      /\/src\/.*\.tsx?$/.test(id)
        ? { code: code.replace(/(["'`])\/([\w/-]+\.(?:webp|svg|pdf))\1/g, "$1./$2$1"), map: null }
        : null,
    // The picture LinkedIn and others show when the link is shared
    transformIndexHtml: () => [
      { tag: "meta", attrs: { property: "og:url", content: SITE }, injectTo: "head" },
      { tag: "meta", attrs: { property: "og:image", content: `${SITE}cover.jpg` }, injectTo: "head" },
      { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" }, injectTo: "head" },
    ],
    // Tells GitHub to serve the files as they are
    generateBundle() {
      this.emitFile({ type: "asset", fileName: ".nojekyll", source: "" });
    },
  };
}

// `npm run build` makes the normal site in dist/.
// `npm run build:pages` makes the GitHub Pages site in docs/.
// `npm run build:streamlit` packs it into the single file that streamlit_app.py shows.
export default defineConfig(({ mode }) =>
  mode === "streamlit"
    ? {
        plugins: [inlinePublicFiles(), react(), viteSingleFile()],
        build: { outDir: "streamlit_site", copyPublicDir: false },
      }
    : mode === "pages"
      ? { base: "./", plugins: [githubPages(), react()], build: { outDir: "docs", chunkSizeWarningLimit: 800 } }
      : { plugins: [react()], build: { chunkSizeWarningLimit: 800 } },
);
