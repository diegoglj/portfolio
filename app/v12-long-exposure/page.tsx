import type { Metadata, Viewport } from "next";
import "./v12.css";
import V12Page from "@/components/versions/v12/V12Page";

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Juan Diego · AI Full Stack — V12 Long Exposure",
  description:
    "V12 del portfolio: plantilla Long Exposure Agency (copia directa del fuente oficial) cableada con los hechos de lib/data.ts — prismas de luz WebGL2, proceso de 45 días y booking por correo.",
};

/* Wrapper de aislamiento: el template trae su propio <style> interno con
   todo namespaced (clases lx-*, resets bajo .lx-root, keyframes lx-*,
   container "lx"), así que no se extrae ni se scopea con @scope — aquí
   solo va el contexto de aislamiento frente al host (Lenis, cursores,
   Tailwind preflight). Ver app/v12-long-exposure/v12.css. */
export default function V12LongExposureRoute() {
  return (
    <div className="v12-root">
      <V12Page />
    </div>
  );
}
