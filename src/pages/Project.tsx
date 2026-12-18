import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SimpleImageSlider from "react-simple-image-slider";
import projects from "../data/projects";
import { useThemeContext } from "../contexts/ContextProvider";
import { tidy } from "../lib/text";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Project() {
  const { id } = useParams();
  const { isDark, toggleTheme } = useThemeContext();
  const sliderBox = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);

  const project = projects.find((p) => String(p.id) === id);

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

  const header = (
    <header className="site-header">
      <div className="container site-nav">
        <Link className="brand" to="/">
          Edgar Tinkamanyire
        </Link>
        <div className="nav-links is-open">
          <Link className="nav-link" to="/">
            Back to home
          </Link>
          <button className="nav-link" aria-pressed={!isDark} onClick={toggleTheme}>
            {isDark ? "Light theme" : "Dark theme"}
          </button>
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

  return (
    <>
      {header}
      <main className="container section project-page">
        <h1 className="project-title">{tidy(project.name)}</h1>
        <p className="muted">{tidy(project.role)}</p>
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
        <p>{project.descriptionFull}</p>
        <ul className="chips" aria-label="Technologies">
          {project.tech.map((t: string) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="work-links">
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
        </div>
      </main>
      <Contact />
      <Footer />
    </>
  );
}
