import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diegoglj.dev"),
  title: "Diego · Dev & ML Engineer",
  description:
    "Ingeniero de software y machine learning. Sistemas que van a producción, decisiones que se explican. Portfolio y contacto.",
  openGraph: {
    title: "Diego · Dev & ML Engineer",
    description:
      "Sistemas de software y ML que van a producción. Código que se sostiene, decisiones que se explican.",
    url: "https://diegoglj.dev",
    siteName: "diegoglj.dev",
    locale: "es_MX",
    type: "website",
  },
};

// Anti-FOUC: apply the stored (or system) theme before first paint.
const themeScript =
  "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}