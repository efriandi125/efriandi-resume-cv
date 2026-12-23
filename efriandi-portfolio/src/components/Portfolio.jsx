import { useEffect, useRef, useState } from "react";
import Section from "./Section.jsx";
import { PORTFOLIO } from "../data.js";

// Harus sama dengan breakpoint .pf-card di styles.css
const NARROW = "(max-width: 720px)";

export default function Portfolio() {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches);
  const [position, setPosition] = useState(0);
  const touchStartX = useRef(null);
  const total = PORTFOLIO.length;
  const perView = narrow ? 1 : 2;
  const pages = Math.max(total - perView + 1, 1);
  const index = Math.min(position, pages - 1);

  useEffect(() => {
    const query = window.matchMedia(NARROW);
    const update = () => setNarrow(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const go = (i) => setPosition((i + pages) % pages);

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
    <Section
      id="portfolio"
      title="Portofolio"
      sub="Aplikasi full-stack dan repositori open-source yang dapat diakses publik di GitHub."
    >
      <div
        className="car"
        role="region"
        aria-roledescription="carousel"
        aria-label="Portofolio"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div className="car-view" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div
            className="car-track pf-track"
            style={{ transform: `translateX(calc(${-index} * (100% + 18px) / ${perView}))` }}
          >
            {PORTFOLIO.map((item, i) => (
              <article
                className="card pf-card"
                key={item.url}
                aria-label={`${i + 1} dari ${total}`}
                aria-roledescription="slide"
                inert={i < index || i >= index + perView}
              >
            <h3>{item.name}</h3>
            <div className="meta">{item.category}</div>
            <p className="pf-desc">{item.desc}</p>
            <ul>
              {item.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="chips pf-chips">
              {item.stack.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
            <div className="pf-foot">
              <a className="pf-link" href={item.url} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
                Lihat di GitHub ↗
              </a>
            </div>
              </article>
            ))}
          </div>
        </div>

        {pages > 1 && (
          <div className="car-ctrl">
            <button className="ib car-btn" onClick={() => go(index - 1)} aria-label="Portofolio sebelumnya">‹</button>
            <div className="car-mid">
              <span className="car-count" aria-live="polite">{index + 1} / {pages}</span>
              <div className="dots">
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    className={`dot${i === index ? " on" : ""}`}
                    onClick={() => go(i)}
                    aria-label={`Lihat posisi ${i + 1}`}
                    aria-current={i === index}
                  />
                ))}
              </div>
            </div>
            <button className="ib car-btn" onClick={() => go(index + 1)} aria-label="Portofolio berikutnya">›</button>
          </div>
        )}
      </div>
    </Section>
  );
}
