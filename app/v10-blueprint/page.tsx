import SynapseFolioTemplate, {
  type SynapseAgent,
  type SynapseClient,
  type SynapseProject,
  type SynapseToken,
} from "@/components/versions/v10/synapse-folio";
import {
  NAME,
  BASE,
  TAGLINE_HEAD,
  TAGLINE_HL,
  ABOUT_PARAS,
  PROJECTS,
  SERVICES,
  V6_HEADINGS,
  CONTACT,
  HABLEMOS,
} from "@/lib/data";

/* V10 — official Synapse Folio template (GSAP), wired 1:1 through the
   template's README props. Facts come only from lib/data.ts and every
   author default is overridden. The template ships its own <style> with
   all selectors scoped under .sy-root and SySerif/SyMono embedded as
   base64 (unique family names): no wrapper/isolation needed, and
   assets are self-hosted under /synapse-folio/. */

export const metadata = {
  title: "Juan Diego · AI Full Stack — V10 Blueprint",
  description:
    "Portafolio de una página que se construye solo: cuatro cursores-agente GSAP arman el hero, el tablero blueprint se arrastra, el reloj marca la hora en Bucaramanga y las secciones se revelan al scroll.",
};

/* Statement tokens — verbatim fragments of TAGLINE_HEAD, split at "Hoy"
   (the same clause boundary the replica used), with the star slot after
   "física" as in the replica's heading model. The highlight clause is the
   { box } token; links closes the lead, eye/coral ride the body, which
   ends on "La punta completa:" (V6_HEADINGS.skills, a verbatim fragment
   of ABOUT_PARAS[1]). */
const head = TAGLINE_HEAD.split(" ");
const hoy = head.indexOf("Hoy");
const lead: SynapseToken[] = [];
head.slice(0, hoy).forEach((w) => {
  lead.push(w);
  if (w.startsWith("física")) lead.push({ slot: "star" });
});
lead.push({ slot: "links" });

const body: SynapseToken[] = [
  ...head.slice(hoy),
  { box: TAGLINE_HL },
  { slot: "eye" },
  V6_HEADINGS.skills + ":",
  { slot: "coral" },
];

/* Pinned note card — "Física en la UIS" is the opening fragment of
   ABOUT_PARAS[0]; the tag is that paragraph's own word "evidencia"
   (the replica read it as "una práctica de evidencia"). */
const note = ABOUT_PARAS[0].split(":")[0];
const noteTag = "evidencia";

/* Selected work — the three stops to open first (the template's §01 is a
   three-card grid). Pairing and blurbs follow the replica's WORK_BODY
   precedent: the verbatim SERVICES body where the mapping is honest.
   Images cycle the three self-hosted project photos. */
const PICK = [4, 0, 1]; // Freelance AI · Document Chat RAG · LLM Development
const BLURB = [SERVICES[1].body, SERVICES[0].body, SERVICES[2].body];
const projects: SynapseProject[] = PICK.map((i, k) => {
  const p = PROJECTS[i];
  const [, year] = p.meta.split(" · ");
  return { title: p.title, kind: p.tag, year, blurb: BLURB[k], image: `p${k + 1}.webp` };
});

/* Clients — one row per org from the PROJECTS metas ("org · year"); work
   is the tag of that org's most recent stop, newest first. */
const orgs = new Map<string, { work: string; year: string }>();
for (const p of PROJECTS) {
  const [name, year] = p.meta.split(" · ");
  const prev = orgs.get(name);
  if (!prev || Number(year) > Number(prev.year)) orgs.set(name, { work: p.tag, year });
}
const clients: SynapseClient[] = [...orgs.entries()]
  .map(([name, v]) => ({ name, work: v.work, year: v.year }))
  .sort((a, b) => Number(b.year) - Number(a.year));

/* The template's four agent cursors, colors verbatim from the official
   defaults. #5468FF (Weaver) stays cursor-chrome only, never text. */
const agents: SynapseAgent[] = [
  { name: "Scout", color: "#1F2FB0" },
  { name: "Weaver", color: "#5468FF" },
  { name: "Pilot", color: "#0B1240" },
  { name: "Relay", color: "#3346D8" },
];

export default function V10BlueprintRoute() {
  return (
    <SynapseFolioTemplate
      brand={NAME.toUpperCase()}
      lead={lead}
      body={body}
      note={note}
      noteTag={noteTag}
      essentially={ABOUT_PARAS[2]}
      projects={projects}
      clients={clients}
      closing={HABLEMOS.question}
      email={CONTACT.email}
      city={BASE.split(",")[0]}
      timeZone="America/Bogota"
      agents={agents}
      playIntro
      assetBase="/synapse-folio/"
    />
  );
}
