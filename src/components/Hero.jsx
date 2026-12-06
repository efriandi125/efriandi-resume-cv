import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data.js";

const STATS = [
  ["4+ tahun", "pengalaman profesional"],
  ["Odoo", "ERP, OWL 2.0, Odoo.sh"],
  ["Python · Go", "backend dan integrasi API"],
  ["Docker · CI", "deployment dan otomasi"],
];

const ACTIONS = [
  ["projects", "Lihat proyek"],
  ["portfolio", "Lihat portofolio"],
];

export default function Hero() {
  const [activeBtn, setActiveBtn] = useState(null);
  const [resetBtn, setResetBtn] = useState(null);
  const scrolledDown = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 220) {
        scrolledDown.current = true;
      } else if (window.scrollY < 60 && scrolledDown.current) {
        scrolledDown.current = false;
        setActiveBtn(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleBtnClick = (e, id) => {
    e.preventDefault();
    if (timerRef.current) clearTimeout(timerRef.current);
    scrolledDown.current = false;

    const scrollToTarget = () => {
      timerRef.current = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", `#${id}`);
      }, 360);
    };

    if (activeBtn === id) {
      setResetBtn(id);
      setActiveBtn(null);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setResetBtn(null);
          setActiveBtn(id);
          scrollToTarget();
        });
      });
    } else {
      setResetBtn(null);
      setActiveBtn(id);
      scrollToTarget();
    }
  };

  return (
    <div className="wrap hero">
      <span className="tag">Tersedia untuk diskusi proyek</span>
      <h1>{PROFILE.name}</h1>
      <p className="sub">{PROFILE.title}</p>
      <p className="lead">{PROFILE.about}</p>
      <div className="btns">
        {ACTIONS.map(([id, label]) => (
          <a
            key={id}
            className={`btn${activeBtn === id ? " active" : ""}${resetBtn === id ? " reset" : ""}`}
            href={`#${id}`}
            onClick={(e) => handleBtnClick(e, id)}
          >
            <span>{label}</span>
          </a>
        ))}
      </div>
      <div className="stats">
        {STATS.map(([big, small]) => (
          <div className="stat" key={big}><b>{big}</b><span>{small}</span></div>
        ))}
      </div>
    </div>
  );
}
