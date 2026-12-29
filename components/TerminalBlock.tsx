"use client";

import { useEffect, useRef, useState } from "react";
import { TERMINAL } from "@/lib/data";

const P = ({ children }: { children: React.ReactNode }) => (
  <span className="term-punct">{children}</span>
);

/* TerminalBlock — a shell that types `node developer.js` character by
   character, then prints a strict-JSON profile: quoted keys (gold),
   string values (green), structural punctuation (grey). Reduced motion
   gets the finished terminal immediately. */
export default function TerminalBlock() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const rafRef = useRef(0);
  const outRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const cmd = TERMINAL.command;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTyped(cmd);
      setDone(true);
      return;
    }

    const start = performance.now();
    const PER_CHAR = 55;
    const frame = (t: number) => {
      const n = Math.min(cmd.length, Math.floor((t - start) / PER_CHAR));
      setTyped(cmd.slice(0, n));
      if (n < cmd.length) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        setDone(true);
      }
    };
    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* Fade the output in once the command finishes typing. */
  useEffect(() => {
    if (!done || !outRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    /* gsap would need an import here; a CSS class transition is enough */
    outRef.current.style.opacity = "1";
  }, [done]);

  const lines = TERMINAL.lines;

  return (
    <div className="term-shell">
      <div className="term-shell-inner">
        <div className="term-bar" aria-hidden="true">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="title">zsh — 80×24</span>
        </div>

        <div className="term-line">
          <span className="term-prompt-arrow" aria-hidden="true">
            ❯
          </span>
          <span className="term-prompt-dir">
            {TERMINAL.prompt}:{TERMINAL.dir}$
          </span>
          <span className="term-typed">{typed}</span>
          {!done && <span className="terminal-cursor" aria-hidden="true" />}
        </div>

        <pre
          ref={outRef}
          className="term-output"
          style={{ opacity: done ? 1 : 0, transition: "opacity 400ms ease" }}
          aria-label="Profile output"
        >
          <P>{"{"}</P>
          {"\n"}
          {lines.map((line, i) => (
            <span key={line.key}>
              {"  "}
              <span className="term-key">&quot;{line.key}&quot;</span>
              <P>: </P>
              <span className="term-str">&quot;{line.value}&quot;</span>
              {i < lines.length - 1 ? <P>,</P> : null}
              {"\n"}
            </span>
          ))}
          <P>{"}"}</P>
        </pre>
      </div>
    </div>
  );
}
