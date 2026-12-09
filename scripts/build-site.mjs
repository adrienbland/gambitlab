// Bundles the website's 3D scene (apps/server/site-src) into apps/server/site, minified, with
// only the parts of Three.js it uses. Run after changing site-src: node scripts/build-site.mjs
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// esbuild comes with Vite (apps/desktop): found through Vite's own dependencies
const viteReq = createRequire(createRequire(path.join(root, "apps/desktop/package.json")).resolve("vite"));
const { build } = viteReq("esbuild");

await build({
  entryPoints: [path.join(root, "apps/server/site-src/v2-scene.js")],
  outfile: path.join(root, "apps/server/site/v2-scene.js"),
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  nodePaths: [path.join(root, "apps/server/node_modules")],
  legalComments: "eof",
  logLevel: "info",
});
