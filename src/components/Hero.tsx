import { contact } from "../data/site";

export default function Hero({ onHire }: { onHire: () => void }) {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="badge">
            <span className="badge-dot" aria-hidden="true" />
            Open to senior engineering roles and select contracts
          </p>
          <h1>Senior FullStack Software Engineer. I lead agile teams that ship.</h1>
          <p className="hero-lede">
            From React front ends to NestJS APIs and AWS pipelines, I own
            features end to end. I build machine learning and artificial
            intelligence into the products I ship, so they grow and respond to
            your data, and I guide developers through agile delivery. My work
            has cut downtime by 35% and lifted engagement by 20%.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onHire}>
              Get in touch
            </button>
            <a
              className="btn btn-ghost"
              href={`${process.env.PUBLIC_URL}/${contact.cv}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read my CV
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src={`${process.env.PUBLIC_URL}/images/edgar-hero.jpg`}
            alt="Portrait of Edgar Tinkamanyire"
            width={900}
            height={900}
          />
        </div>
      </div>
    </section>
  );
}
