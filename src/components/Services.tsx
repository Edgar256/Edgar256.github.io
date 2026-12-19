import { services } from "../data/site";
import Globe from "./Globe";

export default function Services() {
  return (
    <section className="section" id="how-i-work">
      <div className="container">
        <h2>How I work</h2>
        <p className="muted">What I take responsibility for on a team, with the results behind each.</p>
        <div className="how-layout">
          <div className="services-grid">
            {services.map((s) => (
              <article key={s.title} className="service">
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                {s.proof && <p className="service-proof">{s.proof}</p>}
              </article>
            ))}
          </div>
          <div className="how-globe">
            <Globe />
          </div>
        </div>
      </div>
    </section>
  );
}
