import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { BuilderLabSection } from './components/BuilderLabSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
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
    </div>
  );
}

export default App;
