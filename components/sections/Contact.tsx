import TerminalBlock from "../TerminalBlock";
import { HABLEMOS, CONTACT } from "@/lib/data";

/* 05 Contacto — terminal profile first (Jesni), then the giant
   HABLEMOS closing CTA (Ricardo footer move) with the three channels. */
export default function Contact() {
  return (
    <section className="section-wrap" id="contact">
      <div className="section-label">
        <span className="num">06</span>
        <span>Contacto</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        {HABLEMOS.note}
      </p>

      <TerminalBlock />

      <div className="hablemos-block" data-cursor-label="HABLEMOS">
        <p className="hablemos-q">{HABLEMOS.question}</p>
        <p className="hablemos-word">
          {HABLEMOS.word}
          <span className="dot-gold">.</span>
        </p>
        <div className="contact-cta">
          <a className="cta-btn cta-primary" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <span className="contact-links">
            <a href={CONTACT.github} rel="noopener">
              GitHub ↗
            </a>
            <a href={CONTACT.linkedin} rel="noopener">
              LinkedIn ↗
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}