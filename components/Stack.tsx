"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { EASE } from "./easing";

// Edit to match your actual stack.
const stack = [
  "Python",
  "PyTorch",
  "scikit-learn",
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "FastAPI",
  "Docker",
  "pandas",
];

export function Stack() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          herramientas
        </p>
      </Reveal>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {stack.map((tool, i) => (
          <motion.span
            key={tool}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: EASE }}
            whileHover={{
              scale: 1.06,
              y: -2,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }}
            className="rounded-full border border-border px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/40 hover:text-foreground"
          >
            {tool}
          </motion.span>
        ))}
      </div>
    </section>
  );
}