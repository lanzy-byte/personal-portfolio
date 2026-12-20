import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhilosophySection from './components/PhilosophySection';
import InspirationAbout from './components/InspirationAbout';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ChatBot from './components/ChatBot';
import { PROJECTS } from './data/projects';
import { TECHNICAL_SKILLS } from './data/cv';

function App() {
  const year = useMemo(() => new Date().getFullYear(), []);
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProject = PROJECTS[activeIndex];
  const reduceMotion = useReducedMotion();
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToProject = (index: number) => {
    setActiveIndex((index + PROJECTS.length) % PROJECTS.length);
  };

  const nextProject = () => goToProject(activeIndex + 1);
  const previousProject = () => goToProject(activeIndex - 1);

  return (
    <div className="site-shell min-h-screen overflow-x-hidden text-slate-100">
      <Navbar />
      <main className="mx-auto flex max-w-7xl flex-col gap-12 px-6 pb-16 pt-6 md:px-10 lg:px-12">
        <motion.section id="home" className="space-y-12" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <HeroSection />
          <PhilosophySection />
        </motion.section>

        <ProjectsSection
          projects={PROJECTS}
          activeIndex={activeIndex}
          currentProject={currentProject}
          goToProject={goToProject}
          previousProject={previousProject}
          nextProject={nextProject}
        />

        <InspirationAbout />
        <ExperienceSection />
        <section id="skills" className="reveal rounded-3xl border border-white/10 bg-slate-950/60 p-6 sm:p-8">
          <h2 className="text-3xl font-bold">Tools I work with</h2>
          <p className="mt-2 text-slate-300">Technologies I use across software and electronics projects.</p>
          <div className="mt-5 flex flex-wrap gap-2">{TECHNICAL_SKILLS.map((skill) => <span key={skill} className="project-tag px-3 py-2 text-sm">{skill}</span>)}</div>
        </section>
        <section id="now" className="reveal rounded-3xl border border-white/10 bg-slate-950/60 p-6 sm:p-8">
          <h2 className="text-3xl font-bold">Now</h2>
          <p className="mt-2 text-slate-300">Currently improving my portfolio layout and continuing to build practical software and hardware projects.</p>
        </section>
        <ContactSection />
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
        <p>© {year} Lanze Pedrezuela. Designed with a polished visual system and modern portfolio structure.</p>
      </footer>

      <ChatBot />
      {showTop && <button type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })} className="fixed bottom-5 left-5 z-40 rounded-full border border-white/20 bg-slate-900 px-4 py-3 text-white shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300">↑ Top</button>}
    </div>
  );
}

export default App;
