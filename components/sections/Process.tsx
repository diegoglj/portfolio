import { PROCESS } from "@/lib/data";

/* 04 Proceso — numbered editorial rows (Ricardo Chance's process move:
   big display-face numerals, hairline rules, hover gilds the number). */
export default function Process() {
  return (
    <section className="section-wrap" id="process">
      <div className="section-label">
        <span className="num">04</span>
        <span>Proceso</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        Un camino claro desde la primera conversación hasta un sistema que
        corre en producción — sin sorpresas en la entrega.
      </p>

      <div className="process-list">
        {PROCESS.map((step) => (
          <div key={step.num} className="proc-row">
            <span className="proc-num" aria-hidden="true">
              {step.num}
            </span>
            <div>
              <h3 className="proc-title">{step.title}</h3>
              <p className="proc-body">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}