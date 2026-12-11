// Turns each paid course page in courses-src/ into a module the course function serves.
// Run after editing a course: node scripts/build-courses.mjs
import { readFileSync, writeFileSync } from "node:fs";
const pages = { "dot-ram": "courses-src/dot-ram.html", "xray": "courses-src/xray.html", "rpt": "courses-src/rpt.html", "anc": "courses-src/anc.html", "rso": "courses-src/rso.html", "fluoro": "courses-src/fluoro.html" };
for (const [id, src] of Object.entries(pages)) {
  const html = readFileSync(src, "utf8");
  writeFileSync(`netlify/functions/_course-${id}.mjs`, `// Generated from ${src} by scripts/build-courses.mjs. Do not edit.\nexport default ${JSON.stringify(html)};\n`);
  console.log(id, html.length);
}
