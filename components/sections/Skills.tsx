import GravityPit from "../GravityPit";
import { SKILLS } from "@/lib/data";

export default function Skills() {
  return (
    <section className="section-wrap" id="skills">
      <div className="section-label">
        <span className="num">02</span>
        <span>Skills</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        El stack real, no el aspiracional. Arrástralo: la física lo suelta y
        el reset lo devuelve a orden.
      </p>

      <GravityPit pills={SKILLS} />
    </section>
  );
}
