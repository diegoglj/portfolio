/* ============================================================
   V13 FROSTED FOLDER LOOKBOOK — cableado de datos.
   El template oficial (./frosted-folder-lookbook.tsx, copia
   directa, lógica intacta) se cablea AQUÍ con hechos de
   lib/data.ts (READ-ONLY). Reglas (precedente V12):
   - sheets: V13_SHEETS — las cuatro paradas que Juan eligió,
     con title/code/detail derivados de PROJECTS y fotos
     Unsplash (image/alt) ya verificadas en lib/data.ts.
   - cover: title = NAME, subtitle = ROLE, line = BASE,
     footer = EYEBROW (los mismos hechos del host); wordmark
     "JD" (iniciales, corto como pide el template).
   - openLabel/closeLabel en la voz del repo (verbos en
     español, como HERO_CTA/NAV): la carpeta abre y cierra.
   - colores: el host es OLED cálido monocromo (globals.css,
     --bg #0b0b0b); el tint pasa al oro antique del skin
     (--accent-rgb 201,168,82) y el paper al blanco cálido
     del host. El contraste claro-sobre-oscuro del demo se
     conserva; la lógica/animación del template no se toca.
   ============================================================ */

import FrostedFolderLookbook from "./frosted-folder-lookbook";
import { NAME, ROLE, BASE, EYEBROW, V13_SHEETS } from "@/lib/data";

/* Plástico: oro antique del skin del host (warm OLED). */
const TINT = "#c9a852";
/* Papel de las hojas: blanco cálido del host (ink #f5f5f5,
   borde 250,245,238). */
const PAPER = "#f2efe9";
/* Mesa: el --bg del host. */
const BACKGROUND = "#0b0b0b";

export default function V13Page() {
  return (
    <FrostedFolderLookbook
      title={NAME}
      subtitle={ROLE}
      line={BASE}
      footer={EYEBROW}
      wordmark="JD"
      sheets={V13_SHEETS}
      openLabel="Abrir carpeta"
      closeLabel="Cerrar carpeta"
      tint={TINT}
      paper={PAPER}
      background={BACKGROUND}
    />
  );
}