import { useRef, useState } from "react";
import Section from "./Section.jsx";
import { PROJECTS } from "../data.js";

export default function Projects() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = PROJECTS.length;

  const go = (i) => setIndex((i + total) % total);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? index + 1 : index - 1);
  };

  return (
    <Section id="projects" title="Pengalaman Proyek" sub="Implementasi dan pengembangan Odoo untuk klien industri dan produk internal.">
      <div
        className="car"
        role="region"
        aria-roledescription="carousel"
        aria-label="Pengalaman proyek"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div className="car-view" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="car-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {PROJECTS.map((p, i) => (
              <div
                className="car-slide"
                key={p.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} dari ${total}`}
                aria-hidden={i !== index}
              >
                <div className="card">
                  <h3>{p.name}</h3>
                  <div className="meta">{p.period}</div>
                  <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="car-ctrl">
          <button className="ib car-btn" onClick={() => go(index - 1)} aria-label="Proyek sebelumnya">‹</button>
          <div className="car-mid">
            <span className="car-count" aria-live="polite">{index + 1} / {total}</span>
            <div className="dots">
              {PROJECTS.map((p, i) => (
                <button
                  key={p.name}
                  className={`dot${i === index ? " on" : ""}`}
                  onClick={() => go(i)}
                  aria-label={`Lihat proyek ${i + 1}`}
                  aria-current={i === index}
                />
              ))}
            </div>
          </div>
          <button className="ib car-btn" onClick={() => go(index + 1)} aria-label="Proyek berikutnya">›</button>
        </div>
      </div>
    </Section>
  );
}
