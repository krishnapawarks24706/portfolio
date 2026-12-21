

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import AdminApp from './admin/AdminApp';
import { useTheme } from './hooks/useTheme';
import FABContainer from './components/FABContainer';
import { ToastContainer } from 'react-toastify';
import ResumePage from './pages/ResumePage';

const App: React.FC = () => {
  const { theme } = useTheme();
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (route.startsWith('#/admin')) {
    return <AdminApp />;
  }

  if (route === '#/resume') {
    return <ResumePage />;
  }

  return (
    <div className="transition-colors duration-300">
      <div className="bg-[rgb(var(--bg-primary))] text-[rgb(var(--text-primary))] min-h-screen font-sans">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <FABContainer />
        <CommandPalette />
        <ToastContainer
          position="bottom-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={theme}
        />
        <div className="hidden md:block fixed bottom-2 left-4 text-xs text-[rgb(var(--text-muted))]">
          Press <kbd className="px-1.5 py-0.5 border border-[rgb(var(--border-secondary))] rounded">⌘</kbd> <kbd className="px-1.5 py-0.5 border border-[rgb(var(--border-secondary))] rounded">K</kbd> to open command palette
        </div>
      </div>
    </div>
  );
};

export default App;