import { reviews } from "../data/reviews";

export default function Reviews() {
  return (
    <section className="section" id="reviews">
      <div className="container">
        <h2>Reviews</h2>
        <div className="reviews-grid">
          {reviews.map((r) => (
            <figure key={r.author} className="review">
              <blockquote>
                <p>{r.comment}</p>
              </blockquote>
              <figcaption className="review-author">
                <img
                  src={`${process.env.PUBLIC_URL}/images/${r.img}`}
                  alt={r.author}
                  width={56}
                  height={56}
                  loading="lazy"
                />
                <div>
                  <strong>{r.author}</strong>
                  <p className="muted">{r.title}</p>
                  <p className="muted">{r.relationship}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
