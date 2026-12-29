"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "./MagneticButton";
import { EASE } from "./easing";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function StatusBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted">
      <motion.span
        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="h-2 w-2 rounded-full bg-accent"
      />
      disponible para proyectos
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useSpring(mx, { stiffness: 90, damping: 24, mass: 0.6 });
  const gy = useSpring(my, { stiffness: 90, damping: 24, mass: 0.6 });

  function handleMove(e: React.PointerEvent<HTMLElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <section
      ref={ref}
      onPointerMove={handleMove}
      className="relative overflow-hidden"
    >
      {/* Cursor-following glow — subtle, physical lag via spring. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-70 blur-3xl"
        style={{
          left: gx,
          top: gy,
          marginLeft: -210,
          marginTop: -210,
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 13%, transparent) 0%, transparent 62%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-32 sm:pt-40">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
            dev&ensp;//&ensp;ml engineer
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
          >
            Diego<span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Construyo sistemas de software y machine learning que van a
            producción. Código que se sostiene, decisiones que se explican.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <StatusBadge />
            <MagneticButton
              href="mailto:hola@diegoglj.dev"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Hablemos →
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}