import { Link } from "react-router-dom";
import { tidy } from "../lib/text";

export type ProjectData = {
  id: number;
  name: string;
  role: string;
  description: string;
  tech: string[];
  profilePhoto?: string;
  websiteURL?: string;
  codeURL?: string;
  mobileCodeURL?: string;
};

export default function WorkCard({
  project,
  index,
}: {
  project: ProjectData;
  index: number;
}) {
  const photo = project.profilePhoto
    ? `${process.env.PUBLIC_URL}/${project.profilePhoto}`
    : undefined;
  return (
    <article className={index % 2 === 0 ? "work-card" : "work-card work-card-flip"}>
      {photo && (
        <Link to={`/project/${project.id}`} className="work-image" tabIndex={-1} aria-hidden="true">
          <img src={photo} alt="" loading="lazy" />
        </Link>
      )}
      <div className="work-body">
        <h3>{tidy(project.name)}</h3>
        <p className="muted work-role">{tidy(project.role)}</p>
        <p>{project.description}</p>
        <ul className="chips" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="work-links">
          <Link className="btn btn-primary" to={`/project/${project.id}`}>
            View details
          </Link>
          {project.websiteURL && (
            <a className="btn btn-ghost" href={project.websiteURL} target="_blank" rel="noopener noreferrer">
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
        </div>
      </div>
    </article>
  );
}
