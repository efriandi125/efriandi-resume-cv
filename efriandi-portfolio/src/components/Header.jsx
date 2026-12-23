import { useState } from "react";
import { NAV } from "../data.js";

export default function Header({ isDark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#top">efriandi<span>.dev</span></a>
        <nav className={open ? "open" : ""}>
          {NAV.map(([id, label]) => (
            <a key={id} className="l" href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <button className="ib" onClick={onToggleTheme} aria-label="Ganti tema">
            {isDark ? "☀ Terang" : "☾ Gelap"}
          </button>
        </nav>
        <button className="ib burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>☰</button>
      </div>
    </header>
  );
}
