import type { Viewport } from "next";
import "./v8.css";
import V8Page from "@/components/versions/v8/V8Page";

export const viewport: Viewport = {
  themeColor: "#0c0c10",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Juan Diego · AI Full Stack — V8 Relay",
  description:
    "Réplica visual del template Relay (@reacthive): night/cloud, Schibsted Grotesk + JetBrains Mono, loader cobalt, pin de statements, how-it-ships, board de paradas, integraciones y footer con wordmark rayado.",
};

export default function V8RelayRoute() {
  return <V8Page />;
}