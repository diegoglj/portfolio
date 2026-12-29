"use client";

import { useEffect, useRef } from "react";
import { TERMINAL } from "@/lib/data";

const P = ({ children }: { children: React.ReactNode }) => (
  <span className="term-punct">{children}</span>
);

/* TerminalBlock — a shell that types `node developer.js` character by
   character, then prints a strict-JSON profile: quoted keys (gold),
   string values (green), structural punctuation (grey). Reduced motion
   gets the finished terminal immediately.

   Typing writes through refs, not state: the ~1s type-on never
   re-renders the React tree. */
export default function TerminalBlock() {
  const typedRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const outRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const cmd = TERMINAL.command;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = () => {
      if (cursorRef.current) cursorRef.current.style.display = "none";
      if (outRef.current) outRef.current.style.opacity = "1";
    };

    if (reduced) {
      if (typedRef.current) typedRef.current.textContent = cmd;
      finish();
      return;
    }

    const start = performance.now();
    const PER_CHAR = 55;
    let raf = 0;
    const frame = (t: number) => {
      const n = Math.min(cmd.length, Math.floor((t - start) / PER_CHAR));
      if (typedRef.current) typedRef.current.textContent = cmd.slice(0, n);
      if (n < cmd.length) {
        raf = requestAnimationFrame(frame);
      } else {
        finish();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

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
          <span ref={typedRef} className="term-typed" />
          <span ref={cursorRef} className="terminal-cursor" aria-hidden="true" />
        </div>

        <pre
          ref={outRef}
          className="term-output"
          style={{ opacity: 0, transition: "opacity 400ms ease" }}
          aria-label="Profile output"
        >
          <P>{"{"}</P>
          {"\n"}
          {lines.map((line, i) => (
            <span key={line.key}>
              {"  "}
              <span className="term-key">&quot;{line.key}&quot;</span>
              <P>: </P>
              {Array.isArray(line.value) ? (
                <span>
                  <P>[</P>
                  {"\n"}
                  {line.value.map((v, vi) => (
                    <span key={vi}>
                      {"    "}
                      <span className="term-str">&quot;{v}&quot;</span>
                      {vi < line.value.length - 1 ? <P>,</P> : null}
                      {"\n"}
                    </span>
                  ))}
                  <P>]</P>
                </span>
              ) : (
                <span className="term-str">&quot;{line.value}&quot;</span>
              )}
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