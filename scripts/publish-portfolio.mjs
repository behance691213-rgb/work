// Keep Next's other exported routes and use the standalone portfolio at the root.
import { copyFileSync, accessSync } from "node:fs";
for (const route of ["about/product-design", "about/ai-agent-design", "projects/lims",
  "projects/employment-risk", "projects/flexible-work", "projects/adpilot"]) {
  accessSync("out/" + route + "/index.html");
}
accessSync("out/portfolio-v42/controls.js");
copyFileSync("portfolio/index.html", "out/index.html");
