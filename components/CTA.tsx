"use client";

import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          siguiente paso
        </p>
        <h2 className="mt-4 max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
          ¿Tienes un problema que resolver?
        </h2>
        <p className="mt-4 max-w-xl text-muted leading-relaxed">
          Escríbeme con el contexto. Te respondo con un plan concreto, no con
          promesas genéricas.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <MagneticButton
            href="mailto:hola@diegoglj.dev"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Iniciemos →
          </MagneticButton>
          <a
            href="https://github.com/diegoglj"
            className="rounded-full border border-border px-5 py-3 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/diegoglj"
            className="rounded-full border border-border px-5 py-3 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}