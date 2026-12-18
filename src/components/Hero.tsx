import Globe from "./Globe";

export default function Hero({
  onHire,
  onWork,
}: {
  onHire: () => void;
  onWork: () => void;
}) {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="badge">
            <span className="badge-dot" aria-hidden="true" />
            Available for freelance work
          </p>
          <h1>I build and run software that ships.</h1>
          <p className="hero-lede">
            Senior full-stack engineer in Kampala. At ShareCARD I cut platform
            downtime by 35%, and at Simba Group I cut vulnerabilities by 40%.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onHire}>
              Hire me
            </button>
            <button className="btn btn-ghost" onClick={onWork}>
              See my work
            </button>
          </div>
        </div>
        <div className="hero-globe">
          <Globe />
        </div>
      </div>
    </section>
  );
}
