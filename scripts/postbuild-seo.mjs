// Runs after `npm run build`. GitHub Pages serves a static site, so crawlers and link previews
// (WhatsApp, LinkedIn) never run the React app. This writes:
//   build/project/<id>/index.html  a copy of the app shell with that project's own title,
//                                  description and share tags, served with a normal 200 status
//   build/sitemap.xml              the home page and every project page
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SITE = "https://edgar256.github.io";
const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));

// Read the project data (a plain `const projects = [...]; export default projects;` file).
const src = readFileSync(root("src/data/projects.js"), "utf8").replace(/export default projects;?\s*$/, "");
const projects = vm.runInNewContext(`${src}\nprojects`);

// Same rules as src/lib/text.ts (tidy) and src/lib/seo.ts (summarize). Keep them in sync.
const ACRONYMS = new Set(["AI", "JS", "PHP", "API", "APIS", "SEO", "UI", "UX", "AWS", "CMS", "SQL", "HTML", "CSS"]);
const BRANDS = { SAAS: "SaaS", SQLITE: "SQLite", FASTAPI: "FastAPI", TENSORFLOW: "TensorFlow", RAFIKIAPP: "RafikiApp", FAVEAPP: "FaveApp", GETPOINTS: "GetPoints", MONGODB: "MongoDB", MYSQL: "MySQL", GRAPHQL: "GraphQL", WORDPRESS: "WordPress", TYPESCRIPT: "TypeScript", JAVASCRIPT: "JavaScript", NODEJS: "Node.js", "NEXT.JS": "Next.js" };
const tidy = (t) =>
  t !== t.toUpperCase()
    ? t
    : t.split(" ").map((w) => BRANDS[w] || (ACRONYMS.has(w) ? w : w.charAt(0) + w.slice(1).toLowerCase())).join(" ");
const summarize = (text, max = 155) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:]$/, "") + "…";
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const shell = readFileSync(root("build/index.html"), "utf8");

function withMeta(html, { title, description, url }) {
  const set = (re, replacement) => {
    if (!re.test(html)) throw new Error(`postbuild-seo: tag not found: ${re}`);
    html = html.replace(re, replacement);
  };
  set(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  set(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`);
  set(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  set(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  set(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`);
  set(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  set(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  set(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`);
  return html;
}

const urls = [`${SITE}/`];
for (const p of projects) {
  const url = `${SITE}/project/${p.id}/`;
  const html = withMeta(shell, {
    title: `${tidy(p.name)}, ${tidy(p.role)} | Edgar Tinkamanyire`,
    description: summarize(p.description),
    url,
  });
  mkdirSync(root(`build/project/${p.id}`), { recursive: true });
  writeFileSync(root(`build/project/${p.id}/index.html`), html);
  urls.push(url);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map((u, i) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${i === 0 ? "1.0" : "0.6"}</priority>\n  </url>`)
    .join("\n") +
  `\n</urlset>\n`;
writeFileSync(root("build/sitemap.xml"), sitemap);
console.log(`postbuild-seo: wrote ${projects.length} project pages and sitemap.xml`);
