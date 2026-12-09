import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HomeSection } from './components/HomeSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { NAV_ITEMS, SectionId, getSectionFromHash } from './types/navigation';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    if (typeof window === 'undefined') {
      return 'home';
    }
    return getSectionFromHash(window.location.hash);
  });

  const navigateToSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    const target = NAV_ITEMS.find((item) => item.id === section);
    if (target && typeof window !== 'undefined') {
      if (window.location.hash !== target.hash) {
        window.history.pushState(null, '', target.hash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(getSectionFromHash(window.location.hash));
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#090B10] text-[#F3F4F6] flex flex-col">
        <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

        <main className="flex-1 w-full">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {activeSection === 'home' ? (
                <HomeSection onNavigate={navigateToSection} />
              ) : activeSection === 'about' ? (
                <AboutSection />
              ) : activeSection === 'project' ? (
                <ProjectsSection onNavigate={navigateToSection} />
              ) : (
                <ContactSection />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
