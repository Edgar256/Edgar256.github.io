import { useEffect } from "react";

export const SITE_URL = "https://edgar256.github.io";
export const DEFAULT_TITLE = "Edgar Tinkamanyire | Senior FullStack Software Engineer in Kampala, Uganda";
export const DEFAULT_DESCRIPTION =
  "Senior FullStack Software Engineer in Kampala, Uganda. I build secure NestJS, Node.js and React products, run AWS and CI/CD pipelines, and lead agile teams that ship.";

/** Trims text to a search-snippet length, ending on a word boundary. */
export function summarize(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:]$/, "") + "…";
}

function setAttr(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

/** Keeps the tab title and the tags crawlers read in step with the current page. */
export function setPageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = SITE_URL + path;
  document.title = title;
  setAttr('meta[name="description"]', "content", description);
  setAttr('link[rel="canonical"]', "href", url);
  setAttr('meta[property="og:title"]', "content", title);
  setAttr('meta[property="og:description"]', "content", description);
  setAttr('meta[property="og:url"]', "content", url);
  setAttr('meta[name="twitter:title"]', "content", title);
  setAttr('meta[name="twitter:description"]', "content", description);
}

export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    setPageMeta({ title, description, path });
  }, [title, description, path]);
}
