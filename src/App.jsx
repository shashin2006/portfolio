import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About.jsx';
import { Contact } from './components/Contact.jsx';
import { Credentials } from './components/Credentials.jsx';
import { Experience } from './components/Experience.jsx';
import { Footer } from './components/Footer.jsx';
import { Hero } from './components/Hero.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Projects } from './components/Projects.jsx';
import { ResumeModal } from './components/ResumeModal.jsx';
import { Skills } from './components/Skills.jsx';
import { useTheme } from './hooks/usePortfolioHooks.js';

export function App() {
  const [theme, toggleTheme] = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink transition-colors duration-200">
        {/* Skip link for keyboard navigation */}
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Credentials />
          <Contact />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
