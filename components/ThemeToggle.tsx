"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "./easing";

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4 12h2M18 12h2M6 6l1.5 1.5M16.5 16.5L18 18M6 18l1.5-1.5M16.5 7.5L18 6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      aria-label="Cambiar tema"
      title={dark ? "Tema claro" : "Tema oscuro"}
      className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted transition-colors hover:bg-accent/10 hover:text-foreground"
    >
      <motion.span
        animate={{ rotate: dark ? 180 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="grid place-items-center"
      >
        {dark ? <MoonIcon /> : <SunIcon />}
      </motion.span>
    </button>
  );
}