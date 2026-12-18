import { experience } from "../data/site";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2>Experience</h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company} className="job">
              <p className="job-period">{job.period}</p>
              <div>
                <h3>
                  {job.role}, {job.company}
                </h3>
                <ul className="job-points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="job-stack muted">{job.stack.join(", ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
