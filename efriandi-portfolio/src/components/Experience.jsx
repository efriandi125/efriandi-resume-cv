import Section from "./Section.jsx";
import { EXPERIENCE } from "../data.js";

export default function Experience() {
  return (
    <Section id="experience" title="Pengalaman Kerja" sub="Perjalanan karier dari web developer hingga Senior Software Engineer.">
      <div className="tl">
        {EXPERIENCE.map((e) => (
          <div className="item" key={e.role + e.period}>
            <h3>{e.role}</h3>
            <div className="meta">{e.org} · {e.period}</div>
            <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
