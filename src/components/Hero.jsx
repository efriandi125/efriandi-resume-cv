import { PROFILE } from "../data.js";

const STATS = [
  ["4+ tahun", "pengalaman profesional"],
  ["Odoo", "ERP, OWL 2.0, Odoo.sh"],
  ["Python · Go", "backend dan integrasi API"],
  ["Docker · CI", "deployment dan otomasi"],
];

export default function Hero() {
  return (
    <div className="wrap hero">
      <span className="tag">Tersedia untuk diskusi proyek</span>
      <h1>{PROFILE.name}</h1>
      <p className="sub">{PROFILE.title}</p>
      <p className="lead">{PROFILE.about}</p>
      <div className="btns">
        <a className="btn p" href="#projects">Lihat proyek</a>
        <a className="btn" href={`https://wa.me/${PROFILE.wa}`}>WhatsApp</a>
        <a className="btn" href={`mailto:${PROFILE.email}`}>Email</a>
      </div>
      <div className="stats">
        {STATS.map(([big, small]) => (
          <div className="stat" key={big}><b>{big}</b><span>{small}</span></div>
        ))}
      </div>
    </div>
  );
}
