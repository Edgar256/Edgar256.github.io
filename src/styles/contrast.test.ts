import fs from "fs";
import path from "path";

const css = fs.readFileSync(path.join(__dirname, "tokens.css"), "utf8");

function tokens(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /--([a-z-]+):\s*(#[0-9a-f]{6})/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(block))) out[m[1]] = m[2];
  return out;
}

const dark = tokens(css.split(':root[data-theme="light"]')[0]);
const light = tokens(css.split(':root[data-theme="light"]')[1]);

function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string) {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe.each([
  ["dark", dark],
  ["light", light],
])("%s theme meets WCAG AA (4.5:1) for text pairs", (_name, t) => {
  test.each([
    ["text", "bg"],
    ["muted", "bg"],
    ["muted", "surface"],
    ["accent", "bg"],
    ["on-accent", "accent"],
    ["danger", "bg"],
  ])("%s on %s", (fg, bg) => {
    expect(ratio(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5);
  });
});
