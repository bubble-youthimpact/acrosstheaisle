// Collects the licence text of every package that ships inside the app. Run: node scripts/licenses.mjs
import fs from "node:fs";
import path from "node:path";
const seen = new Map();
function walk(name, from) {
  let dir = from;
  while (!fs.existsSync(path.join(dir, "node_modules", name, "package.json"))) { const up = path.dirname(dir); if (up === dir) return; dir = up; }
  const at = path.join(dir, "node_modules", name);
  if (seen.has(at)) return;
  const pkg = JSON.parse(fs.readFileSync(path.join(at, "package.json"), "utf8"));
  const file = fs.readdirSync(at).find((f) => /^(licen[sc]e|copying)/i.test(f));
  seen.set(at, `${pkg.name} ${pkg.version} (${typeof pkg.license === "string" ? pkg.license : "see text"})\n\n${file ? fs.readFileSync(path.join(at, file), "utf8").trim() : ""}`);
  for (const dep of Object.keys(pkg.dependencies ?? {})) walk(dep, at);
}
const root = JSON.parse(fs.readFileSync("package.json", "utf8"));
for (const dep of [...Object.keys(root.dependencies), "tailwindcss", "tw-animate-css"]) walk(dep, process.cwd());
const ofl = fs.readdirSync("node_modules/@fontsource-variable/fraunces").find((f) => /^licen/i.test(f));
const korean = `Noto Sans CJK KR and Noto Serif CJK KR (SIL Open Font License 1.1)\n\nCopyright Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. Subset under the name ATA.\n\n${fs.readFileSync(`node_modules/@fontsource-variable/fraunces/${ofl}`, "utf8").split("\n").slice(1).join("\n").trim()}`;
fs.writeFileSync("public/licenses.txt", [...[...seen.values()].sort(), korean].join("\n\n----------\n\n"));
console.log(seen.size, "packages");
