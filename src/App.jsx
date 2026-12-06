import useTheme from "./hooks/useTheme.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Footer from "./components/Footer.jsx";
import { PROFILE } from "./data.js";

export default function App() {
  const { isDark, toggle } = useTheme();
  return (
    <>
      <Header isDark={isDark} onToggleTheme={toggle} />
      <main id="top">
        <Hero />
        <Section id="about" title="Tentang Saya">
          <p className="lead" style={{ maxWidth: 760 }}>
            {PROFILE.about} Pengalaman saya mencakup pengembangan modul kustom Odoo, laporan
            akuntansi dan perpajakan, integrasi API (TikTok Shop, Coretax), serta deployment
            dengan Docker, NGINX, dan CI/CD.
          </p>
        </Section>
        <Experience />
        <Projects />
        <Portfolio />
        <Skills />
        <Education />
      </main>
      <Footer />
    </>
  );
}
