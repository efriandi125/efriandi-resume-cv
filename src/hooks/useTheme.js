import { useEffect, useState } from "react";

const read = () => {
  try { return localStorage.getItem("theme"); } catch { return null; }
};

export default function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
  }, [theme]);

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = (theme || (systemDark ? "dark" : "light")) === "dark";

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch { /* abaikan */ }
    setTheme(next);
  };

  return { isDark, toggle };
}
