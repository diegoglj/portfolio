import IsometricPortfolio from "./isometric-portfolio";
import {
  ABOUT_PARAS,
  CONTACT,
  CREDENTIALS,
  FOOTER_LINE,
  HABLEMOS,
  HERO_CTA,
  NAME,
  PROCESS,
  PROJECTS,
  SERVICES,
  SKILLS,
} from "@/lib/data";

/* Posters: propios (line-art dibujado a mano para esta ruta), NO los assets del
   template. El pase WebGL2 del componente los re-traza como outlines; sin
   WebGL2 se muestran tal cual. Data URIs: same-origin, el canvas puede leerlos. */
const uri = (body: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#ffffff"/>' +
      body +
      "</svg>"
  );

const POSTERS = [
  // Document Chat RAG — documento + burbujas de chat
  uri(
    '<g fill="none" stroke="#14161c" stroke-width="2"><rect x="120" y="120" width="420" height="480"/><path d="M180 200h300M180 260h300M180 320h220M180 380h260M180 440h300M180 500h180"/><path d="M640 180h420v260H760l-60 70v-70h-60z"/><path d="M700 240h300M700 300h240"/><path d="M640 520h420v140H700l-60 50v-50h-100z" stroke="#1f43ff"/><path d="M700 570h300" stroke="#1f43ff"/></g>'
  ),
  // LLM Development — curva de loss sobre ejes
  uri(
    '<g fill="none" stroke="#14161c" stroke-width="2"><path d="M120 100v500h1040"/><path d="M140 160C300 180 420 380 560 430S900 470 1140 480" stroke="#1f43ff"/><path d="M140 180C320 260 480 300 640 360S960 420 1140 440"/><circle cx="560" cy="430" r="8"/><circle cx="900" cy="460" r="8"/><path d="M120 620h1040" stroke-dasharray="6 8"/><text x="132" y="86" font-family="monospace" font-size="22" fill="#59606f">loss</text><text x="1064" y="668" font-family="monospace" font-size="22" fill="#59606f">steps</text></g>'
  ),
  // DL Research · CFD — líneas de corriente
  uri(
    '<g fill="none" stroke="#14161c" stroke-width="2"><path d="M100 200C400 200 500 120 700 120S1100 200 1180 200"/><path d="M100 300C400 300 520 220 700 220S1100 300 1180 300" stroke="#1f43ff"/><path d="M100 400C400 400 520 320 700 320S1100 400 1180 400"/><path d="M100 500C400 500 520 430 700 430S1100 500 1180 500"/><ellipse cx="700" cy="320" rx="140" ry="60"/><path d="M640 320h120"/></g>'
  ),
  // Full Stack · amb — ventana + capas
  uri(
    '<g fill="none" stroke="#14161c" stroke-width="2"><rect x="140" y="100" width="1000" height="520"/><path d="M140 160h1000"/><circle cx="180" cy="130" r="6"/><circle cx="210" cy="130" r="6"/><path d="M200 240h400v120H200zM680 240h400v120H680zM200 420h880v140H200z" stroke="#1f43ff"/><path d="M240 300h320M720 300h320M240 480h800"/></g>'
  ),
  // Freelance AI — terminal
  uri(
    '<g fill="none" stroke="#14161c" stroke-width="2"><rect x="160" y="120" width="960" height="480"/><path d="M160 180h960"/><circle cx="200" cy="150" r="6"/><circle cx="230" cy="150" r="6"/><circle cx="260" cy="150" r="6"/><path d="M200 260l60 40-60 40" stroke="#1f43ff"/><path d="M300 300h260" stroke="#1f43ff"/><path d="M200 380h420M200 440h340M200 500h520"/></g>'
  ),
  // VB Developer · E&P — hoja de cálculo + torre
  uri(
    '<g fill="none" stroke="#14161c" stroke-width="2"><rect x="140" y="120" width="640" height="480"/><path d="M140 200h640M140 280h640M140 360h640M140 440h640M140 520h640M300 120v480M460 120v480M620 120v480"/><path d="M880 600L980 160l100 440" stroke="#1f43ff"/><path d="M920 440h120M940 300h80"/></g>'
  ),
];

/* Líneas conectivas ES, fiel a los tags reales de PROJECTS (sin métricas). */
const LINES = [
  "Chat con RAG sobre documentos enterprise: chunking, embeddings y reranking medidos.",
  "Fine-tuning al dominio con benchmarks y gates de regresión.",
  "Investigación en deep learning: CNN y CFD sobre datos reales.",
  "Full stack en .NET: interfaz, API y base de datos en producción.",
  "Agentes con herramientas y MLOps para entregas freelance.",
  "Automatización en VBA y SQL Server para exploración y producción.",
];

/* Roles reales: TERMINAL.experience + años de PROJECTS.meta, newest first. */
const ROLES = [
  { role: "AI Full Stack Engineer", client: "Creai", time: "2025 — hoy" },
  { role: "ML Engineer · LLM Development", client: "UIS", time: "2024" },
  { role: "Full Stack Engineer", client: "amb", time: "2023" },
  { role: "Deep Learning Researcher", client: "UIS", time: "2023" },
  { role: "VB Developer", client: "E&P", time: "2022" },
];

export default function V9Page() {
  return (
    <IsometricPortfolio
      className="v9-route"
      word="JUAN"
      name={NAME}
      headline={["De la física,", "a la IA que se despliega."]}
      intro={ABOUT_PARAS[0]}
      email={CONTACT.email}
      cta={HERO_CTA.primary}
      projects={PROJECTS.map((p, i) => ({
        title: p.title,
        client: p.meta,
        line: LINES[i],
        poster: POSTERS[i],
        alt: "Dibujo técnico de " + p.title,
      }))}
      layers={SERVICES.map((s) => ({ name: s.title, line: s.body }))}
      process={PROCESS}
      skills={SKILLS}
      credentials={CREDENTIALS.map(({ title, issuer, date }) => ({ title, issuer, date }))}
      roles={ROLES}
      links={[
        { label: "GitHub", href: CONTACT.github },
        { label: "LinkedIn", href: CONTACT.linkedin },
      ]}
      closing={HABLEMOS.question}
      closingLine={FOOTER_LINE}
    />
  );
}