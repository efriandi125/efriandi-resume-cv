import Section from "./Section.jsx";
import { SKILLS } from "../data.js";
import {
  OdooLogo,
  OwlLogo,
  PythonLogo,
  GolangLogo,
  DockerLogo,
  CiLogo,
  CdLogo,
} from "./TechLogos.jsx";
import { BrandLogo, RestLogo, hasBrand } from "./BrandIcons.jsx";

const SKILL_ICONS = {
  Odoo: <OdooLogo className="chip-logo" />,
  "OWL 2.0": <OwlLogo className="chip-logo" />,
  Python: <PythonLogo className="chip-logo" />,
  "Golang (Gin)": <GolangLogo className="chip-logo chip-logo-go" />,
  Docker: <DockerLogo className="chip-logo chip-logo-docker" />,
  CI: <CiLogo className="chip-logo" />,
  CD: <CdLogo className="chip-logo" />,
  "REST API": <RestLogo className="chip-logo" />,
  "Odoo.sh": <OdooLogo className="chip-logo" />,
};

const iconFor = (s) =>
  SKILL_ICONS[s] ?? (hasBrand(s) ? <BrandLogo name={s} className="chip-logo" /> : null);

export default function Skills() {
  return (
    <Section id="skills" title="Keahlian" sub="Teknologi yang digunakan dalam pekerjaan dan proyek.">
      {SKILLS.map(([group, list]) => (
        <div className="skillgrp" key={group}>
          <h3>{group}</h3>
          <div className="chips">
            {list.map((s) => (
              <span className="chip" key={s}>
                {iconFor(s)}
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
