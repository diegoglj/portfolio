import { SERVICES } from "@/lib/data";

/* 03 Servicios — capability grid with display-face titles and mono
   gold tags. Each card is a cursor-reticle target. */
export default function Services() {
  return (
    <section className="section-wrap" id="services">
      <div className="section-label">
        <span className="num">03</span>
        <span>Servicios</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        Cuatro frentes, un mismo criterio: grounding medible, guardrails
        reales y datos que llegan a producción sin romperse.
      </p>

      <div className="cap-grid">
        {SERVICES.map((c) => (
          <article key={c.num} className="cap-card" data-cursor-label={c.title}>
            <span className="cap-num">{c.num} /</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <span className="cap-tag">{c.tag}</span>
          </article>
        ))}
      </div>
    </section>
  );
}