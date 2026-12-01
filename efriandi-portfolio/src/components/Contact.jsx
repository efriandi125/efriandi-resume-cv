import Section from "./Section.jsx";
import { PROFILE } from "../data.js";

export default function Contact() {
  return (
    <Section id="contact" title="Kontak" sub="Mari berdiskusi tentang proyek Odoo, Python, atau integrasi sistem.">
      <div className="grid contact">
        <a className="c" href={`https://wa.me/${PROFILE.wa}`}><small>Telepon / WhatsApp</small><strong>{PROFILE.phone}</strong></a>
        <a className="c" href={`mailto:${PROFILE.email}`}><small>Email</small><strong>{PROFILE.email}</strong></a>
      </div>
    </Section>
  );
}
