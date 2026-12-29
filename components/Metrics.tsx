"use client";

import { Counter } from "./Counter";
import { Reveal } from "./Reveal";

// Edit these to reflect your real numbers.
const stats = [
  { value: 6, suffix: "+", label: "años construyendo" },
  { value: 14, suffix: "", label: "modelos en producción" },
  { value: 23, suffix: "", label: "proyectos entregados" },
];

export function Metrics() {
  return (
    <section className="border-y border-border">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-px sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.12}>
            <div className="flex h-full flex-col justify-center gap-2 px-6 py-8 sm:px-8">
              <span className="text-4xl font-semibold tracking-tight sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {s.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}