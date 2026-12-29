import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Instrument_Serif,
  Red_Hat_Display,
  Roboto_Mono,
} from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import CursorReticle from "@/components/CursorReticle";
import CursorBuild from "@/components/CursorBuild";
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

/* Display face for giant editorial headlines (Ricardo Chance layer).
   Weight 400 serves V6 Biotech, whose headings are light per the
   Integrated Bio reference. */
const display = Red_Hat_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
});

/* V6 Biotech signature mono (Integrated Bio reference): the lime-dot
   micro-labels are set in Roboto Mono. */
const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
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
      className={`${jakarta.variable} ${jetbrains.variable} ${instrument.variable} ${display.variable} ${robotoMono.variable}`}
    >
      <body>
        <SmoothScroll />
        <CursorReticle />
        <CursorBuild />
        {children}
      </body>
    </html>
  );
}
