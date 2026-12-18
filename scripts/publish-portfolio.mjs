// Keep Next's other exported routes and use the standalone portfolio at the root.
import { copyFileSync, accessSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
for (const route of ["about/product-design", "about/ai-agent-design", "projects/lims",
  "projects/employment-risk", "projects/flexible-work", "projects/adpilot"]) {
  accessSync("out/" + route + "/index.html");
}
accessSync("out/portfolio-v42/controls.js");
copyFileSync("portfolio/index.html", "out/index.html");

// Standalone pages bypass Next's metadata, including the root copied above.
const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const icons = [
  `<link rel="icon" href="${base}/favicon.ico?v=yang-b" sizes="16x16 32x32 48x48">`,
  `<link rel="icon" href="${base}/favicon.svg?v=yang-b" type="image/svg+xml" sizes="any">`,
].join("\n");
for (const file of readdirSync("out", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const path = "out/" + file;
  const html = readFileSync(path, "utf8");
  if (/<link\b[^>]*\brel=["'](?:shortcut )?icon["']/i.test(html)) continue;
  const updated = html.replace(/<\/head>/i, icons + "\n$&");
  if (updated !== html) writeFileSync(path, updated);
}
