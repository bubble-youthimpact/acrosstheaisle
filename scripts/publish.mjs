// After `vite build`: adds what the website needs (one page per address, a sitemap) and packs the copy the app downloads.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";

import { createServer } from "vite";

const SITE = "https://acrosstheaisle.app";
const { minAppBuild } = JSON.parse(fs.readFileSync("package.json", "utf8"));
const { build } = JSON.parse(fs.readFileSync("dist/build.json", "utf8"));
const html = fs.readFileSync("dist/index.html", "utf8");

fs.rmSync("site", { recursive: true, force: true });
fs.mkdirSync("site/app", { recursive: true });
const file = `web-${build}.zip`;
execFileSync("zip", ["-qr", `../site/app/${file}`, "."], { cwd: "dist" });
const sha256 = createHash("sha256").update(fs.readFileSync(`site/app/${file}`)).digest("hex");
fs.writeFileSync("site/app/latest.json", JSON.stringify({ build, file, sha256, minAppBuild }));
fs.cpSync("dist", "site", { recursive: true });
// Website only; the app opens lessons one at a time.
execFileSync("sh", ["-c", "zip -qj site/lessons/Civics_15_New.zip dist/lessons/module-*.pdf"]);

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { LEADERS } = await vite.ssrLoadModule("/src/data/leaders.ts");
await vite.close();

const pages = [
  ["/", "Across the Aisle: which historical leader do you lead like?", "Answer 22 quick questions, find the historical leader whose style is closest to yours and explore the evidence."],
  ["/quiz", "Assessment", "12 personality questions and 10 leadership questions, each with two choices."],
  ["/results", "Your results", "Your personality type, leadership profile and closest historical match."],
  ["/leaders", "Historical leaders library", "Profiles that put achievements and criticisms side by side."],
  ["/compare", "Compare two leaders", "Offices, achievements, criticisms and leadership approach, side by side."],
  ["/learn", "Learn", "Politics basics, timelines, discussion questions and workshop materials."],
  ["/civic-education", "Learn Politics Basics", "Government, democracy and the rule of law."],
  ["/timelines", "Historical timelines", "Key events from the careers of historical leaders."],
  ["/discussion", "Discussion questions", "Prompts about leadership, history and civic values."],
  ["/workshops", "Workshop materials", "Lesson outlines you can print."],
  ["/about", "How it works", "Scoring, leader matching, sources and limitations."],
  ["/feedback", "Feedback", "Suggest a leader or report an error."],
  ["/privacy", "Privacy policy", "What Across the Aisle keeps on your device and what it sends."],
  ["/credits", "Credits and licences", "Portrait credits and open source licences."],
  ["/saved", "Saved", "Your past results and favorite leaders."],
  ["/more", "More", "Settings and information."],
  ...LEADERS.map((leader) => [`/leaders/${leader.slug}`, leader.name, leader.summary, leader.portrait]),
];
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const [address, name, description, image] of pages) {
  const title = escape(address === "/" ? name : `${name} · Across the Aisle`);
  const tags = `<title>${title}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${SITE}${address}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:image" content="${SITE}${image ?? "/icon-512.png"}" />
    <meta property="og:type" content="website" />`;
  const page = html.replace(/<title>.*<\/title>/, () => tags);
  const target = address === "/" ? "site/index.html" : `site${address}.html`;
  fs.mkdirSync(target.slice(0, target.lastIndexOf("/")), { recursive: true });
  fs.writeFileSync(target, page);
  if (address === "/leaders") fs.mkdirSync("site/leaders", { recursive: true }), fs.writeFileSync("site/leaders/index.html", page);
}
fs.writeFileSync("site/404.html", html);
fs.writeFileSync("site/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
const listed = pages.filter(([address]) => !["/results", "/saved", "/more"].includes(address));
fs.writeFileSync("site/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map(([address]) => `<url><loc>${SITE}${address}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`site/ ready: ${pages.length} pages, app copy ${file}`);
