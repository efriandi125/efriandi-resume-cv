import Section from "./Section.jsx";
import { PROJECTS } from "../data.js";

export default function Projects() {
  return (
    <Section id="projects" title="Pengalaman Proyek" sub="Implementasi dan pengembangan Odoo untuk klien industri dan produk internal.">
      <div className="grid">
        {PROJECTS.map((p) => (
          <div className="card" key={p.name}>
            <h3>{p.name}</h3>
            <div className="meta">{p.period}</div>
            <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
