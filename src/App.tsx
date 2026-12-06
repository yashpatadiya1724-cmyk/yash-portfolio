import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { BuilderLabSection } from './components/BuilderLabSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { BackToTop } from './components/BackToTop';

export function App() {
  useEffect(() => {
    const originalTitle = document.title;
    const onVisibilityChange = () => {
      document.title = document.hidden
        ? 'Come back! 👀 — Yash Patadiya'
        : originalTitle;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      document.title = originalTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <BuilderLabSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificatesSection />
      </main>
      <ContactSection />
      <BackToTop />
    </div>
  );
}

export default App;
