import { appendFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { renderPage } from "./src/render.ts";

// Both pages are written out as full HTML at build time, so they read fine
// without JavaScript and search engines see everything. index.html is the
// English page, zh/index.html the Chinese one; both are empty shells.
function pages(): Plugin {
  return {
    name: "homepage-pages",
    transformIndexHtml: {
      order: "pre",
      handler: (html, context) => renderPage(html, context.path.startsWith("/zh/") ? "zh" : "en"),
    },
  };
}

// Minifying drops the copyright comments of what the site bundles, so their
// licenses ship as a file of their own, linked from the footer. Vite lists
// the scripts and the font; it can't see packages that only Sass reads.
const licenses = "licenses.txt";

function sassLicenses(): Plugin {
  return {
    name: "homepage-sass-licenses",
    apply: "build",
    writeBundle({ dir }) {
      const text = readFileSync(new URL("./node_modules/@carbon/styles/LICENSE", import.meta.url), "utf8");
      appendFileSync(
        join(dir!, licenses),
        `\n## @carbon/styles and the @carbon packages it uses (Apache-2.0)\n\nCopyright IBM Corp.\n\n${text}`,
      );
    },
  };
}

export default defineConfig({
  plugins: [pages(), sassLicenses()],
  build: {
    target: "es2022",
    license: { fileName: licenses },
    rollupOptions: { input: ["index.html", "zh/index.html"] },
  },
});
