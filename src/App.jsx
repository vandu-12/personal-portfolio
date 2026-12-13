import { useEffect, useState } from 'react';
import { AboutAndExperience } from './components/AboutAndExperience';
import { Contact } from './components/Contact';
import { EducationAndCertifications } from './components/EducationAndCertifications';
import { EmailModal } from './components/EmailModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onOpenEmailModal={() => setEmailModalOpen(true)}
      />
      <main>
        <Hero onOpenEmailModal={() => setEmailModalOpen(true)} />
        <AboutAndExperience />
        <Skills />
        <Projects />
        <EducationAndCertifications />
        <Contact />
      </main>
      <Footer />
      <EmailModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
      />
    </div>
  );
}
