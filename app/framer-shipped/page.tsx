import type { Metadata } from "next";
import ShippedWithFramer from "@/components/sections/shipped-with-framer/App";
import "./framer.css";

export const metadata: Metadata = {
  title: "Juan Diego · AI Full Stack — Shipped with Framer",
  description:
    "Sección 'Shipped with Framer' capturada verbatim de 21st.dev (framer.com?section=07-section): marquee doble de showcase con el motion original.",
};

export default function FramerShippedRoute() {
  return (
    <div className="shipped-with-framer-root" style={{ isolation: "isolate" }}>
      <ShippedWithFramer />
    </div>
  );
}
