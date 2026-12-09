import Section from "./Section.jsx";
import { EDUCATION, CERTS } from "../data.js";

export default function Education() {
  return (
    <Section id="education" title="Pendidikan & Sertifikasi">
      <div className="card edu" style={{ marginBottom: 16 }}>
        <div>
          <h3>{EDUCATION.school}</h3>
          <div className="meta" style={{ margin: 0 }}>{EDUCATION.major} · {EDUCATION.period}</div>
        </div>
        {EDUCATION.url && (
          <a href={EDUCATION.url} target="_blank" rel="noopener noreferrer">
            Verifikasi di PDDikti
          </a>
        )}
      </div>
      <div className="card">
        {CERTS.map((c) => (
          <div className="cert" key={c.name}>
            <div><strong>{c.name}</strong><br /><small>{c.org}</small></div>
            {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer">Verifikasi</a>}
          </div>
        ))}
      </div>
    </Section>
  );
}
