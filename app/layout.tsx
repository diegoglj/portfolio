import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import CursorReticle from "@/components/CursorReticle";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diegoglj.dev"),
  title: "Juan Diego · AI Full Stack Engineer",
  description:
    "De la física a la IA enterprise: sistemas que se despliegan, se evalúan y se sostienen. Portfolio y contacto.",
  openGraph: {
    title: "Juan Diego · AI Full Stack Engineer",
    description:
      "De la física a la IA enterprise: sistemas que se despliegan, se evalúan y se sostienen.",
    url: "https://diegoglj.dev",
    siteName: "diegoglj.dev",
    locale: "es_CO",
    type: "website",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${jakarta.variable} ${jetbrains.variable} ${instrument.variable}`}
    >
      <body>
        <SmoothScroll />
        <CursorReticle />
        {children}
      </body>
    </html>
  );
}
