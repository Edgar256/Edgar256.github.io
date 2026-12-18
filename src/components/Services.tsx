import { services } from "../data/site";

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <h2>What I build for clients</h2>
        <div className="services-grid">
          {services.map((s, i) => (
            <article key={s.title} className={i === 0 ? "service service-wide" : "service"}>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              {s.proof && <p className="service-proof">{s.proof}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
