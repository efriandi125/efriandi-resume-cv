import Section from "./Section.jsx";
import { SKILLS } from "../data.js";
import { OdooLogo, PythonLogo, GolangLogo } from "./TechLogos.jsx";

const SKILL_ICONS = {
  Odoo: <OdooLogo className="chip-logo" />,
  Python: <PythonLogo className="chip-logo" />,
  "Golang (Gin)": <GolangLogo className="chip-logo chip-logo-go" />,
};

export default function Skills() {
  return (
    <Section id="skills" title="Keahlian" sub="Teknologi yang digunakan dalam pekerjaan dan proyek.">
      {SKILLS.map(([group, list]) => (
        <div className="skillgrp" key={group}>
          <h3>{group}</h3>
          <div className="chips">
            {list.map((s) => (
              <span className="chip" key={s}>
                {SKILL_ICONS[s]}
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
