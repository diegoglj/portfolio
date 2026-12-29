import { CREDENTIALS, CONTACT } from "@/lib/data";

/* 05 Credenciales — quiet two-column grid of the certifications that
   back the stack. No pills, no badges: title + mono meta line with the
   credential ID fingerprint; full verification lives on LinkedIn. */
export default function Credentials() {
  return (
    <section className="section-wrap" id="credentials">
      <div className="section-label">
        <span className="num">05</span>
        <span>Credenciales</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        Diez credenciales que respaldan el stack — las que usan los servicios,
        no las coleccionadas.
      </p>

      <div className="credentials-grid">
        {CREDENTIALS.map((c) => (
          <div key={c.title} className="cred-row">
            <span className="cred-title">{c.title}</span>
            <span className="cred-meta">
              {c.issuer} · {c.date}
              {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
            </span>
          </div>
        ))}
      </div>

      <p className="cred-note">
        <a href={CONTACT.linkedin} rel="noopener">
          IDs completos y verificación en LinkedIn ↗
        </a>
      </p>
    </section>
  );
}