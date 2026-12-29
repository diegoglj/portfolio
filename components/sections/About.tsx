import { HoverScrambleText } from "../ui/HoverScrambleText";
import { ABOUT_HEADLINE, ABOUT_PARAS, METRICS } from "@/lib/data";

export default function About() {
  return (
    <section className="section-wrap" id="about">
      <div className="section-label">
        <span className="num">01</span>
        <span>About</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <h2 className="about-headline">
        <HoverScrambleText text={ABOUT_HEADLINE} duration={500} />
      </h2>

      <div data-skew>
        {ABOUT_PARAS.map((p, i) => (
          <p key={i} className="about-para">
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
