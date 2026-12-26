import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SimpleImageSlider from "react-simple-image-slider";
import projects from "../data/projects";
import { useThemeContext } from "../contexts/ContextProvider";
import { tidy } from "../lib/text";
import { DEFAULT_DESCRIPTION, summarize, usePageMeta } from "../lib/seo";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Logo from "../components/Logo";

export default function Project() {
  const { id } = useParams();
  const { isDark, toggleTheme } = useThemeContext();
  const sliderBox = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);

  const project = projects.find((p) => String(p.id) === id);

  usePageMeta(
    project
      ? `${tidy(project.name)}, ${tidy(project.role)} | Edgar Tinkamanyire`
      : "Project not found | Edgar Tinkamanyire",
    project ? summarize(project.description) : DEFAULT_DESCRIPTION,
    project ? `/project/${project.id}/` : "/"
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const measure = () => {
      const w = sliderBox.current?.clientWidth;
      if (w) setWidth(w);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [project]);

  const goContact = () => {
    const el = document.getElementById("contact");
    if (!el) return;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  const header = (
    <header className="site-header">
      <div className="container site-nav">
        <Link className="brand" to="/">
          <Logo />
        </Link>
        <div className="nav-links is-open">
          <Link className="nav-link" to="/">
            Back to home
          </Link>
          {project && (
            <Link className="nav-link" to="/#work">
              All work
            </Link>
          )}
          <button className="nav-link" aria-pressed={!isDark} onClick={toggleTheme}>
            {isDark ? "Light theme" : "Dark theme"}
          </button>
          {project && (
            <button className="btn btn-primary nav-cta" onClick={goContact}>
              Get in touch
            </button>
          )}
        </div>
      </div>
    </header>
  );

  if (!project) {
    return (
      <>
        {header}
        <main className="container section">
          <h1>Project not found</h1>
          <p className="muted">There is no project with that address.</p>
          <Link className="btn btn-primary" to="/">
            Back to home
          </Link>
        </main>
      </>
    );
  }

  const images = [
    ...(project.profilePhoto ? [`${process.env.PUBLIC_URL}/${project.profilePhoto}`] : []),
    ...(project.photos || []).map((f: string) => `${process.env.PUBLIC_URL}/images/${f}`),
  ];

  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const contribution: string[] = project.contribution || [];

  return (
    <>
      {header}
      <main className="container section project-page">
        <h1 className="project-title">{tidy(project.name)}</h1>

        <dl className="project-summary">
          <div>
            <dt>Role</dt>
            <dd>{tidy(project.role)}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>
              <ul className="chips" aria-label="Technologies">
                {project.tech.map((t: string) => (
                  <li key={t}>{tidy(t)}</li>
                ))}
              </ul>
            </dd>
          </div>
          {(project.websiteURL || project.codeURL) && (
            <div>
              <dt>Links</dt>
              <dd className="work-links">
                {project.websiteURL && (
                  <a className="btn btn-primary" href={project.websiteURL} target="_blank" rel="noopener noreferrer">
                    Visit website
                  </a>
                )}
                {project.codeURL && (
                  <a className="btn btn-ghost" href={project.codeURL} target="_blank" rel="noopener noreferrer">
                    View code
                  </a>
                )}
                {project.mobileCodeURL && (
                  <a className="btn btn-ghost" href={project.mobileCodeURL} target="_blank" rel="noopener noreferrer">
                    Mobile app code
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>

        <div ref={sliderBox} className="project-slider">
          {images.length > 0 && (
            <SimpleImageSlider
              width={width}
              height={Math.round(width * 0.62)}
              images={images}
              showBullets
              showNavs
              autoPlay={false}
              bgColor="transparent"
            />
          )}
        </div>

        <div className="project-body">
          <section aria-labelledby="overview-h">
            <h2 id="overview-h">Overview</h2>
            <p>{project.descriptionFull}</p>
          </section>

          {project.roleRecap && (
            <section aria-labelledby="role-h">
              <h2 id="role-h">My role</h2>
              <p>{project.roleRecap}</p>
            </section>
          )}

          {contribution.length > 0 && (
            <section aria-labelledby="did-h">
              <h2 id="did-h">What I did</h2>
              <ul className="project-list">
                {contribution.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <nav className="project-pager" aria-label="More projects">
          <Link to={`/project/${prev.id}`} rel="prev">
            <span className="muted">Previous project</span>
            <strong>{tidy(prev.name)}</strong>
          </Link>
          <Link className="project-pager-all" to="/#work">
            All work
          </Link>
          <Link to={`/project/${next.id}`} rel="next">
            <span className="muted">Next project</span>
            <strong>{tidy(next.name)}</strong>
          </Link>
        </nav>
      </main>
      <Contact />
      <Footer />
    </>
  );
}
