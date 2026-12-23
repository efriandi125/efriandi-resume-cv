import { PROFILE } from "../data.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">© {new Date().getFullYear()} {PROFILE.name}. Dibangun dengan React 19 dan Vite.</div>
    </footer>
  );
}
