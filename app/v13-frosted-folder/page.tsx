import type { Metadata, Viewport } from "next";
import "./v13.css";
import V13Page from "@/components/versions/v13/V13Page";

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Juan Diego · AI Full Stack — V13 Frosted Folder",
  description:
    "V13 del portfolio: plantilla Frosted Folder Lookbook (copia directa del fuente oficial) cableada con los hechos de lib/data.ts — una carpeta plástica translúcida que derrama los cuatro proyectos sobre la mesa.",
};

/* Wrapper de aislamiento: el template trae su propio <style> interno con
   todo namespaced (clases ffl-*, keyframes propios, guard
   prefers-reduced-motion), así que no se extrae ni se scopea — aquí solo
   va el contexto de aislamiento frente al host (Lenis, cursores, Tailwind
   preflight). Ver app/v13-frosted-folder/v13.css. */
export default function V13FrostedFolderRoute() {
  return (
    <div className="v13-root">
      <V13Page />
    </div>
  );
}