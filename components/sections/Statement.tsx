import { STATEMENT_HEADLINE, ABOUT_PARAS, METRICS } from "@/lib/data";

/* 01 Perfil — the giant editorial statement (Ricardo Chance structure:
   huge headline with serif-italic gold accents, prose below, metrics
   strip closing the section). */
export default function Statement() {
  return (
    <section className="section-wrap" id="about">
      <div className="section-label">
        <span className="num">01</span>
        <span>Perfil</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <h2 className="statement-headline">
        {STATEMENT_HEADLINE.map((seg, i) =>
          seg.italic ? <em key={i}>{seg.text}</em> : <span key={i}>{seg.text}</span>,
        )}
      </h2>

      <div data-skew>
        {ABOUT_PARAS.map((p, i) => (
          <p key={i} className="prose-para">
            {p}
          </p>
        ))}
      </div>

      <div className="metrics-strip">
        {METRICS.map((m) => (
          <div key={m.label} className="metric">
            <div className="value">{m.value}</div>
            <div className="label">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}