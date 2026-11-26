import { useEffect, useRef } from 'react';
import ContactView from './components/ContactView.jsx';
import DesktopHeader from './components/DesktopHeader.jsx';
import DotField from './components/DotField.jsx';
import Footer from './components/Footer.jsx';
import HomeView from './components/HomeView.jsx';
import MobileHeader from './components/MobileHeader.jsx';
import MobileNav from './components/MobileNav.jsx';
import ProjectsView from './components/ProjectsView.jsx';
import ResumeView from './components/ResumeView.jsx';
import useHashView from './hooks/useHashView.js';
import useTheme from './hooks/useTheme.js';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [view, navigate] = useHashView();
  const mainRef = useRef(null);

  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="app-shell relative flex flex-col overflow-hidden bg-canvas font-sans text-ink md:block md:overflow-visible">
      <DotField />

      <MobileHeader
        view={view}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />
      <DesktopHeader
        view={view}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />

      <main
        ref={mainRef}
        className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain md:overflow-visible"
      >
        <div key={view} className="apple-view">
          {view === 'home' ? <HomeView onNavigate={navigate} /> : null}
          {view === 'resume' ? <ResumeView /> : null}
          {view === 'projects' ? <ProjectsView /> : null}
          {view === 'contact' ? <ContactView /> : null}
        </div>
        <Footer />
      </main>

      <MobileNav view={view} onNavigate={navigate} />
    </div>
  );
}
