import { tools } from "../data/site";

export default function ToolStrip() {
  const list = (hidden: boolean) => (
    <ul className="tool-list" aria-hidden={hidden || undefined}>
      {tools.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
  return (
    <section className="tool-strip" aria-label="Tools I work with">
      <div className="tool-track">
        {list(false)}
        {list(true)}
      </div>
    </section>
  );
}
