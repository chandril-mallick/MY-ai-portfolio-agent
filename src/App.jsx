import { useEffect, useState } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/sections/About';
import Journey from './components/sections/Journey';
import Startups from './components/sections/Startups';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';

import Contact from './components/sections/Contact';
import Fun from './components/sections/Fun';
import TerminalConsole from './components/sections/TerminalConsole';
import FluidBackground from './components/FluidBackground';
import CustomCursor from './components/CustomCursor';
import SectionModal from './components/SectionModal';
import { AnimatePresence, motion } from 'framer-motion';
import { playSound } from './lib/sound';

const SECTION_CONFIG = {
  about: {
    title: 'About Me',
    pageTitle: 'About Me — Chandril Mallick | AI Engineer',
    description: 'Learn about Chandril Mallick — B.Tech CSE student, AI Engineer, AI Intern at Samsung Innovation Campus (Sep–Nov 2025) & IEEE 2026 Researcher.',
    Content: About,
  },
  journey: {
    title: 'My Story',
    pageTitle: 'My Story & Experience — Chandril Mallick',
    description: 'Journey of Chandril Mallick from CLI tools to production RAG systems, Samsung Internship & FlyRank AI.',
    Content: Journey,
  },
  startups: {
    title: 'Building the Future',
    pageTitle: 'PathShala AI & Startups — Chandril Mallick',
    description: 'PathShala AI — Voice-first Bengali AI exam copilot for JEE, NEET, WBJEE & UPSC.',
    Content: Startups,
  },
  projects: {
    title: 'Featured Projects',
    pageTitle: 'AI Projects & RAG Systems — Chandril Mallick',
    description: 'Dabba AI local RAG platform, SmartSant-IoT medical prediction, FastAPI & PyTorch projects.',
    Content: Projects,
  },
  skills: {
    title: 'Technical Skills',
    pageTitle: 'Technical Skills & Tech Stack — Chandril Mallick',
    description: 'Tech stack: RAG, LangChain, PyTorch, FastAPI, React, Tailwind CSS, FAISS, Docker, NLP.',
    Content: Skills,
  },
  fun: {
    title: 'Achievements',
    pageTitle: 'Achievements & Recognition — Chandril Mallick',
    description: 'SBI Youth Ideathon Top 1,000, HP Dreams Unlocked Top 25, hackathons and certifications.',
    Content: Fun,
  },
  contact: {
    title: 'Get in Touch',
    pageTitle: 'Contact & Hire — Chandril Mallick | Kolkata, India',
    description: 'Get in touch with Chandril Mallick for AI engineering roles, consulting, or project collaborations.',
    Content: Contact,
  },
  terminal: {
    title: 'Interactive Console',
    pageTitle: 'Interactive Developer Console — Chandril Mallick',
    description: 'Interactive UNIX CLI terminal console to query Chandril Mallick’s projects, stack & research.',
    Content: TerminalConsole,
  },
};

const getSectionFromHash = () => {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return SECTION_CONFIG[hash] ? hash : 'home';
};

function App() {
  const [activeSection, setActiveSection] = useState(getSectionFromHash);
  const isModalOpen = activeSection !== 'home' && SECTION_CONFIG[activeSection];
  const section = SECTION_CONFIG[activeSection];

  // Sync section on browser back/forward and hash changes
  useEffect(() => {
    const syncFromLocation = () => setActiveSection(getSectionFromHash());
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  // Dynamic SEO document title & description
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (activeSection === 'home') {
      document.title = 'Chandril Mallick — AI Engineer (RAG & LLMs), Founder of PathShala AI';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Chandril Mallick is an AI engineer and CSE student in Kolkata who builds RAG and healthcare-AI systems: PathShala AI, a Bengali voice tutor for JEE/NEET; Dabba AI, an offline study copilot; and SmartSant-IoT, published at IEEE 2026. Projects, resume and contact.'
        );
      }
    } else if (SECTION_CONFIG[activeSection]) {
      document.title = SECTION_CONFIG[activeSection].pageTitle;
      if (metaDesc) {
        metaDesc.setAttribute('content', SECTION_CONFIG[activeSection].description);
      }
    }
  }, [activeSection]);

  useEffect(() => {
    if (!isModalOpen) {
      document.body.style.overflow = '';
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  const handleNavigate = (sectionId) => {
    const nextSection = sectionId === 'home' || SECTION_CONFIG[sectionId] ? sectionId : 'about';
    playSound(nextSection === 'home' ? 'click' : 'pop');
    if (nextSection !== activeSection) {
      const targetUrl = nextSection === 'home'
        ? window.location.pathname + window.location.search
        : `#${nextSection}`;
      window.history.pushState(null, '', targetUrl);
      setActiveSection(nextSection);
    }
  };

  const closeModal = () => {
    playSound('click');
    if (activeSection !== 'home') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      setActiveSection('home');
    }
  };

  return (
    <div className="min-h-[100dvh] bg-brand-bg text-brand-dark font-sans overflow-x-hidden relative">
      <CustomCursor />
      <FluidBackground />
      <Header onAbout={() => handleNavigate('about')} hidden={Boolean(isModalOpen)} />

      <main className="relative z-0 min-h-[100dvh] w-full max-w-[100vw] overflow-x-hidden">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && <Hero key="hero" onNavigate={handleNavigate} />}
        </AnimatePresence>

        <AnimatePresence>
          {isModalOpen && (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] bg-brand-dark/20 backdrop-blur-sm cursor-default"
              onClick={closeModal}
              aria-label="Close section"
            />
          )}
        </AnimatePresence>

        {section && (
          <SectionModal title={section.title} active={isModalOpen} onClose={closeModal}>
            <section.Content />
          </SectionModal>
        )}
      </main>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} hidden={isModalOpen} />
    </div>
  );
}

export default App;
