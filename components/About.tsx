import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          criterio sobre ruido
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Listo decisiones, no solo tecnologías.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-6 max-w-2xl space-y-4 text-muted leading-relaxed">
          <p>
            La mayoría de los portfolios listan stacks. Este lista
            decisiones: por qué este modelo y no otro, qué trade-off
            aceptamos, y qué métrica lo demuestra.
          </p>
          <p>
            Trabajo el ancho completo — datos, entrenamiento, despliegue y
            monitoreo. Si no va a producción, no está terminado.
          </p>
        </div>
      </Reveal>
    </section>
  );
}