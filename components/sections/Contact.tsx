import TerminalBlock from "../TerminalBlock";
import { CONTACT } from "@/lib/data";

export default function Contact() {
  return (
    <section className="section-wrap" id="contact">
      <div className="section-label">
        <span className="num">{CONTACT.label}</span>
        <span>{CONTACT.title}</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        {CONTACT.body}
      </p>

      <TerminalBlock />

      <div className="contact-cta" data-cursor-label="CONTACT">
        <a className="cta-btn cta-primary" href={`mailto:${CONTACT.email}`}>
          Escribirme
        </a>
        <a className="cta-btn" href={CONTACT.github} rel="noopener">
          GitHub ↗
        </a>
        <a className="cta-btn" href={CONTACT.linkedin} rel="noopener">
          LinkedIn ↗
        </a>
      </div>
    </section>
  );
}
