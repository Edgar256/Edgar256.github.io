import { experience } from "../data/site";

// Only the most recent role still marked "Present" is the active node.
const currentIndex = experience.findIndex((j) => j.period.includes("Present"));

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2>Experience</h2>
        <ol className="timeline">
          {experience.map((job, i) => (
            <li
              key={job.company}
              className={i === currentIndex ? "job job-current" : "job"}
            >
              <div className="job-head">
                <h3>{job.company}</h3>
                <p className="job-period">{job.period}</p>
              </div>
              <p className="job-role">{job.role}</p>
              {job.points.length > 0 && (
                <ul className="job-points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {job.stack.length > 0 && (
                <ul className="job-stack" aria-label="Technologies">
                  {job.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
