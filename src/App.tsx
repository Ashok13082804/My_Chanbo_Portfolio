import React, { useState, useEffect } from 'react';
import { Book } from './components/Book';
import { FloatingPetals } from './components/FloatingPetals';
import { CustomCursor } from './components/CustomCursor';
import { CoverPage } from './components/pages/CoverPage';
import { AboutPage } from './components/pages/AboutPage';
import { SkillsPage } from './components/pages/SkillsPage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { ExperiencePage } from './components/pages/ExperiencePage';
import { ContactPage } from './components/pages/ContactPage';
import { Sun, Moon, Menu, X, ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState<boolean>(window.innerWidth >= 1024);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Monitor screen resizing for layout shift
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const downloadResume = () => {
    window.open('/resume.pdf', '_blank');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div
      className={`min-h-screen text-gray-200 transition-colors duration-500 relative flex flex-col justify-between ${
        isDarkMode
          ? 'bg-[#0A0612] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,81,169,0.18),rgba(0,0,0,0))]'
          : 'bg-[#150F25] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,81,169,0.3),rgba(0,0,0,0))]'
      }`}
    >
      {/* Background Interactive Particles */}
      <FloatingPetals />

      {/* Custom Cursor System */}
      <CustomCursor />

      {/* Main Premium Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-purple-950/10 backdrop-blur-md border-b border-purple-500/10 py-4 px-6 md:px-12 flex justify-between items-center select-none">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-purple-500/30 flex items-center justify-center bg-purple-950/50 shadow-[0_0_10px_rgba(120,81,169,0.2)]">
            <span className="text-xs font-serif font-bold text-cyan-400">CS</span>
          </div>
          <span className="text-sm font-semibold tracking-[0.2em] uppercase text-white font-serif">
            Chandhini S
          </span>
        </div>

        {/* Desktop Header Links */}
        {isDesktop ? (
          <div className="flex items-center gap-6 text-xs uppercase font-mono tracking-widest text-gray-400">
            <span className="text-[10px] text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-950/30 border border-cyan-800/20">
              Interactive 3D Book Layout
            </span>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="interactive-hover p-2 rounded-full hover:bg-purple-950/30 border border-purple-800/15 text-purple-300 hover:text-cyan-400 transition-all"
              title="Toggle ambient lighting"
            >
              {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
            </button>
          </div>
        ) : (
          /* Mobile Controls */
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="interactive-hover p-2 rounded-full bg-purple-950/30 border border-purple-800/15 text-purple-300 hover:text-cyan-400 transition-all"
            >
              {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-purple-950/30 border border-purple-800/15 text-purple-300 hover:text-cyan-400 transition-all"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        )}
      </header>

      {/* Mobile Drawer Menu */}
      {!isDesktop && mobileMenuOpen && (
        <div className="fixed inset-0 z-35 bg-purple-950/95 backdrop-blur-lg flex flex-col justify-center items-center gap-6 font-serif text-2xl text-white">
          <button onClick={() => scrollToSection('mobile-cover')} className="hover:text-cyan-400 transition-colors">Cover</button>
          <button onClick={() => scrollToSection('mobile-about')} className="hover:text-cyan-400 transition-colors">About</button>
          <button onClick={() => scrollToSection('mobile-skills')} className="hover:text-cyan-400 transition-colors">Skills</button>
          <button onClick={() => scrollToSection('mobile-projects')} className="hover:text-cyan-400 transition-colors">Projects</button>
          <button onClick={() => scrollToSection('mobile-experience')} className="hover:text-cyan-400 transition-colors">Experience</button>
          <button onClick={() => scrollToSection('mobile-contact')} className="hover:text-cyan-400 transition-colors">Contact</button>
        </div>
      )}

      {/* Main Content Render */}
      <main className="flex-1 w-full pt-20">
        {isDesktop ? (
          /* Desktop View: Full 3D Book Layout */
          <div className="w-full flex items-center justify-center select-none">
            <Book />
          </div>
        ) : (
          /* Mobile View: Vertical Editorial Magazine Layout */
          <div className="w-full max-w-2xl mx-auto px-4 py-8 space-y-16">
            
            <section id="mobile-cover" className="min-h-[85vh] flex items-center glass-premium rounded-3xl overflow-hidden border border-purple-500/10">
              <CoverPage onOpenBook={() => scrollToSection('mobile-about')} onDownloadResume={downloadResume} />
            </section>
            
            <section id="mobile-about" className="glass rounded-3xl p-2.5 overflow-hidden border border-white/5 shadow-xl">
              <AboutPage />
            </section>

            <section id="mobile-skills" className="glass rounded-3xl p-2.5 overflow-hidden border border-white/5 shadow-xl">
              <SkillsPage />
            </section>

            <section id="mobile-projects" className="glass rounded-3xl p-2.5 overflow-hidden border border-white/5 shadow-xl">
              <ProjectsPage />
            </section>

            <section id="mobile-experience" className="glass rounded-3xl p-2.5 overflow-hidden border border-white/5 shadow-xl">
              <ExperiencePage />
            </section>

            <section id="mobile-contact" className="glass rounded-3xl p-2.5 overflow-hidden border border-white/5 shadow-xl">
              <ContactPage />
            </section>

          </div>
        )}
      </main>

      {/* Mobile Scroll-to-Top Button */}
      {!isDesktop && showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-cyan-500 text-black shadow-lg shadow-cyan-950/20 z-40 transition-all scale-100 hover:scale-105 active:scale-95"
        >
          <ArrowUp size={16} />
        </button>
      )}

      {/* Footer copyright */}
      <footer className="w-full py-6 text-center text-xs text-gray-500 font-mono border-t border-purple-500/10 z-10 select-none">
        <div>© {new Date().getFullYear()} Chandhini S. Portfolio. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default App;
