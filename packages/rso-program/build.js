// Builds the five Word templates of the Aegis RSO Program Package.
// Usage: node packages/rso-program/build.js [output folder]
const path = require("path"), fs = require("fs");
const out = process.argv[2] || path.join(__dirname, "dist");
fs.mkdirSync(out, { recursive: true });
(async () => {
  for (const f of ["01-rsc-charter", "02-alara", "03-annual-review", "04-sops", "05-forms"]) {
    await require("./" + f)(out);
    console.log("built", f);
  }
})().catch((e) => { console.error(e); process.exit(1); });
