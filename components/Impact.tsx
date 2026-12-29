"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { EASE } from "./easing";

// A crisp, engineering-flavoured line that draws itself on scroll.
// Swap the points for your real metric series when you add case studies.
const W = 480;
const H = 180;
const points: [number, number][] = [
  [0, 150],
  [60, 140],
  [120, 155],
  [180, 110],
  [240, 120],
  [300, 80],
  [360, 95],
  [420, 50],
  [480, 28],
];

const linePath = points
  .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`)
  .join(" ");
const areaPath = `${linePath} L${W},${H} L0,${H} Z`;

export function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          impacto
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          La curva que importa.
        </h2>
        <p className="mt-3 max-w-xl text-muted leading-relaxed">
          Cada entrega deja una huella medible. Esta tendencia se dibuja sola —
          reemplázala con tus métricas reales (latencia, precisión, ingresos)
          cuando incorpores los case studies.
        </p>
      </Reveal>

      <div className="mt-8 rounded-2xl border border-border bg-background/60 p-6 sm:p-8">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-48 w-full overflow-visible"
          role="img"
          aria-label="Tendencia de impacto"
        >
          {/* faint grid lines */}
          {[45, 90, 135].map((y) => (
            <line
              key={y}
              x1={0}
              x2={W}
              y1={y}
              y2={y}
              stroke="var(--border)"
              strokeWidth="1"
            />
          ))}

          {/* area fill fades in */}
          <motion.path
            d={areaPath}
            fill="color-mix(in srgb, var(--accent) 10%, transparent)"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          />

          {/* the line draws itself */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.6, ease: EASE }}
          />

          {/* vertices pop in with a stagger */}
          {points.map(([x, y], i) => (
            <motion.circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="3.5"
              fill="var(--accent)"
              initial={{ scale: 0, opacity: 0 }}
              animate={
                inView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0, opacity: 0 }
              }
              transition={{
                delay: 0.3 + i * 0.12,
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
            />
          ))}
        </svg>

        <div className="mt-4 flex items-center justify-between font-mono text-xs text-muted">
          <span>2023</span>
          <span className="text-accent">tendencia de entrega</span>
          <span>2026</span>
        </div>
      </div>
    </section>
  );
}