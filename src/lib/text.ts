const ACRONYMS = new Set(["AI", "JS", "PHP", "API", "APIS", "SEO", "UI", "UX", "AWS", "CMS", "SQL", "HTML", "CSS"]);
const BRANDS: Record<string, string> = {
  SAAS: "SaaS",
  SQLITE: "SQLite",
  FASTAPI: "FastAPI",
  TENSORFLOW: "TensorFlow",
  RAFIKIAPP: "RafikiApp",
  FAVEAPP: "FaveApp",
  GETPOINTS: "GetPoints",
  MONGODB: "MongoDB",
  MYSQL: "MySQL",
  GRAPHQL: "GraphQL",
  WORDPRESS: "WordPress",
  TYPESCRIPT: "TypeScript",
  JAVASCRIPT: "JavaScript",
  NODEJS: "Node.js",
  "NEXT.JS": "Next.js",
};

/** Title-cases text that is entirely upper case; mixed-case text is left alone. */
export function tidy(text: string): string {
  if (text !== text.toUpperCase()) return text;
  return text
    .split(" ")
    .map((w) => {
      if (BRANDS[w]) return BRANDS[w];
      if (ACRONYMS.has(w)) return w;
      return w.charAt(0) + w.slice(1).toLowerCase();
    })
    .join(" ");
}
