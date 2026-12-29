import "./v5.css";
import V5Page from "@/components/versions/v5/V5Page";

export const metadata = {
  title: "Juan Diego · AI Full Stack — V5 Incubator",
  description:
    "Versión Incubator del portafolio de Juan Diego: esqueleto CoLabs — hero partido con stats en círculos, cards semánticas por color, filas numeradas y CTA de cierre.",
};

export default function V5IncubatorRoute() {
  return <V5Page />;
}