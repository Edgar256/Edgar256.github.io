import { useState } from "react";
import projects from "../data/projects";
import techStack from "../data/techStack";
import { tidy } from "../lib/text";
import WorkCard, { ProjectData } from "./WorkCard";

// Partial match lets "PAYMENTS" catch "PESAPAL PAYMENTS". "AI" must be a whole word,
// or it would also catch tags such as "TAILWIND".
const matches = (tag: string, filter: string) =>
  filter === "AI" ? /\bAI\b/i.test(tag) : tag.toLowerCase().includes(filter.toLowerCase());

export default function Work() {
  const [filter, setFilter] = useState("ALL");
  const all = projects as ProjectData[];
  const shown =
    filter === "ALL"
      ? all
      : all.filter((p) => p.tech.some((t) => matches(t, filter)));

  return (
    <section className="section" id="work">
      <div className="container">
        <h2>Selected work</h2>
        <div className="filters" role="group" aria-label="Filter projects by technology">
          {techStack.map((tech) => (
            <button
              key={tech}
              className="chip-button"
              aria-pressed={filter === tech}
              onClick={() => setFilter(tech)}
            >
              {tech === "ALL" ? "All" : tidy(tech)}
            </button>
          ))}
        </div>
        <p className="muted" aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
        <div className="work-list">
          {shown.map((p, i) => (
            <WorkCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
