import { CAPABILITIES } from "@/lib/data";

export default function EnterpriseAI() {
  return (
    <section className="section-wrap" id="enterprise-ai">
      <div className="section-label">
        <span className="num">03</span>
        <span>Enterprise AI</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        Cuatro frentes, un mismo criterio: grounding medible, guardrails
        reales y datos que llegan a producción sin romperse.
      </p>

      <div className="cap-grid">
        {CAPABILITIES.map((c) => (
          <article
            key={c.num}
            className="cap-card"
            data-cursor-label={c.title}
          >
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
