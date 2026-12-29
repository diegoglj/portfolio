"use client";

import { useState } from "react";

/* Pause control for the looping tickers (loops > 5s need one per
   ui-ux-pro-max "Auto-Rotating Content Controls"). Toggles a class on
   the page root; CSS pauses every .v1-ticker inside it. */
export default function TickerToggle() {
  const [paused, setPaused] = useState(false);

  return (
    <button
      type="button"
      className="v1-toggle"
      aria-pressed={paused}
      onClick={(e) => {
        const root = e.currentTarget.closest(".v1-root");
        root?.classList.toggle("v1-paused", !paused);
        setPaused(!paused);
      }}
    >
      {paused ? "Reanudar" : "Pausar"}
    </button>
  );
}