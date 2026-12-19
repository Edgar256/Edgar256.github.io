import { ReactNode, useEffect, useRef, useState } from "react";
import { pipelineSteps } from "../data/pipeline";

const AUTO_MS = 3500;

const Icon = ({ children }: { children: ReactNode }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ICONS: Record<string, ReactNode> = {
  commit: (
    <Icon>
      <circle cx="12" cy="12" r="3" />
      <path d="M3 12h6M15 12h6" />
    </Icon>
  ),
  review: (
    <Icon>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </Icon>
  ),
  test: (
    <Icon>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
    </Icon>
  ),
  secure: (
    <Icon>
      <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  ),
  deploy: (
    <Icon>
      <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
    </Icon>
  ),
  monitor: (
    <Icon>
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </Icon>
  ),
};

export default function Pipeline() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const root = useRef<HTMLElement>(null);
  const last = pipelineSteps.length - 1;

  // Keep cycling through the stages, giving each one its full time on screen, even after a click.
  // Hovering or focusing the section pauses it, and reduced motion turns it off.
  useEffect(() => {
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || !inView || reduced) return;
    const t = window.setTimeout(() => setActive((a) => (a >= last ? 0 : a + 1)), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, inView, last]);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = pipelineSteps[active];
  const pick = (i: number) => setActive(i);

  return (
    <section className="section" id="pipeline" ref={root}>
      <div
        className="container"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <p className="kicker">Code delivery pipeline</p>
        <h2>From commit to production</h2>
        <p className="muted pipeline-lede">
          How a change travels from my editor to your users, and what I put in place at each stage.
        </p>

        <div className="pipe" role="group" aria-label="Pipeline stages">
          <div className="pipe-track" aria-hidden="true">
            <span className="pipe-fill" style={{ width: `${(active / last) * 100}%` }} />
          </div>
          {pipelineSteps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={
                "pipe-node" + (i === active ? " is-active" : i < active ? " is-done" : "")
              }
              aria-pressed={i === active}
              onClick={() => pick(i)}
            >
              <span className="pipe-icon">{ICONS[s.id]}</span>
              <span className="pipe-label">{s.label}</span>
            </button>
          ))}
        </div>

        <div className="pipe-detail">
          <p className="pipe-step">
            <span className="pipe-step-icon" aria-hidden="true">
              {ICONS[step.id]}
            </span>
            {String(active + 1).padStart(2, "0")} · {step.label}
          </p>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
          <ul className="pipe-tags" aria-label="Tools and practices">
            {step.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
