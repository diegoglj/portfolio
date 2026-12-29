import NeuralField from "@/components/NeuralField";

/*
 * Neural field — experiment 01.
 * The simulation lives in components/NeuralField (shared with the hero);
 * this page is just its densest, most interactive setting: 110 nodes,
 * teal wiring, ambient drift, cursor physics.
 */
export default function Lab() {
  return (
    <main className="relative h-screen w-full overflow-hidden bg-background">
      <NeuralField nodeCount={110} className="absolute inset-0 h-full w-full" />

      {/* overlay copy */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            neural field&ensp;//&ensp;experiment 01
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Juan Diego<span className="text-accent">.</span>
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            110 nodos, spring physics, aristas k-NN. Mueve el cursor: el campo
            lo percibe y se settle de vuelta. Física, no animación.
          </p>
        </div>

        <div className="pointer-events-auto flex items-center justify-between font-mono text-xs text-muted">
          <span className="text-accent">three.js · r3f-free · 60fps</span>
          <a
            href="/"
            className="rounded-full border border-border px-4 py-2 transition-colors hover:border-accent/40 hover:text-foreground"
          >
            ← volver al landing
          </a>
        </div>
      </div>
    </main>
  );
}