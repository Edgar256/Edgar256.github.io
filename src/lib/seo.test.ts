import { setPageMeta, summarize, DEFAULT_TITLE } from "./seo";

test("summarize leaves short text alone and trims long text on a word boundary", () => {
  expect(summarize("A short sentence.")).toBe("A short sentence.");
  const long = "word ".repeat(80);
  const out = summarize(long, 50);
  expect(out.length).toBeLessThanOrEqual(50);
  expect(out.endsWith("…")).toBe(true);
  expect(out).not.toMatch(/wor…$/);
});

test("setPageMeta updates the title and the tags crawlers read", () => {
  document.head.innerHTML = `
    <meta name="description" content="old" />
    <link rel="canonical" href="https://edgar256.github.io/" />
    <meta property="og:title" content="old" />
    <meta property="og:description" content="old" />
    <meta property="og:url" content="old" />
    <meta name="twitter:title" content="old" />
    <meta name="twitter:description" content="old" />`;
  setPageMeta({ title: "Project | Edgar", description: "About the project", path: "/project/3/" });
  expect(document.title).toBe("Project | Edgar");
  const get = (sel: string, attr: string) => document.head.querySelector(sel)?.getAttribute(attr);
  expect(get('meta[name="description"]', "content")).toBe("About the project");
  expect(get('link[rel="canonical"]', "href")).toBe("https://edgar256.github.io/project/3/");
  expect(get('meta[property="og:url"]', "content")).toBe("https://edgar256.github.io/project/3/");
  expect(get('meta[property="og:title"]', "content")).toBe("Project | Edgar");
  expect(DEFAULT_TITLE).toMatch(/Senior FullStack Software Engineer/);
});
