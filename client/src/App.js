import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Cpu } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

// Page Imports
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Resume from './pages/Resume';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', chapter: '01' },
    { name: 'About', path: '/about', chapter: '02' },
    { name: 'Experience', path: '/experience', chapter: '03' },
    { name: 'Projects', path: '/projects', chapter: '04' },
    { name: 'Gallery', path: '/gallery', chapter: '05' },
    { name: 'Contact', path: '/contact', chapter: '06' },
  ];
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#FAF7F2] text-[#1C1A17] font-sans selection:bg-[#24407C]/30">
        {/* Navigation Bar */}
        <nav className="fixed inset-x-0 top-3 z-[100] px-3 sm:top-4 sm:px-5">
          <div className="pill-nav glass relative mx-auto max-w-6xl rounded-full border-[#E3DCCE] px-4 py-2.5 sm:px-6">
          <motion.div style={{ scaleX: progress }} className="absolute inset-x-8 bottom-0 h-px origin-left bg-[#24407C]" />
          <div className="flex items-center justify-between gap-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-[#24407C] font-bold tracking-tighter text-xl ">
              <Cpu size={20} />
              <span> Joshua C. Cordova CpE</span>
            </Link>

            {/* Desktop Links (Hidden on Mobile) */}
            <div className="hidden items-center gap-1 text-[10px] font-medium uppercase tracking-[0.18em] lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? 'nav-active-glow rounded-full bg-[#24407C]/10 px-3.5 py-2 text-[#24407C] transition-all'
                      : 'rounded-full px-3.5 py-2 text-[#45413A] transition-all hover:bg-[#FFFFFF] hover:text-[#35579E]'
                  }
                >
                  <span className="mr-1.5 font-mono text-[9px] text-[#24407C]/80">{link.chapter}</span>{link.name}
                </NavLink>
              ))}
            </div>

            {/* Mobile Toggle Button */}
            <button
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="text-[#1C1A17] p-2 lg:hidden" 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="absolute inset-x-0 top-[calc(100%+0.5rem)] overflow-hidden rounded-3xl border border-[#E3DCCE] bg-[#FAF7F2]/95 backdrop-blur-xl lg:hidden"
              >
                <div className="flex flex-col p-6 gap-6">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.path} 
                      to={link.path} 
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-bold tracking-widest uppercase hover:text-[#24407C]"
                    >
                      <span className="mr-2 font-mono text-xs text-[#24407C]">{link.chapter}</span>{link.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </nav>

        {/* Dynamic Content Area */}
        <main className="p-6 pb-28 pt-28 md:p-8 md:pt-32">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/resume" element={<Resume />} />
            <Route
              path="*"
              element={
                <div className="glass mx-auto max-w-2xl rounded-[2rem] border-[#E3DCCE] p-10 text-center">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#24407C]">404</p>
                  <h1 className="mt-3 text-3xl font-semibold text-[#1C1A17]">This page drifted off course</h1>
                  <p className="mt-3 text-sm leading-relaxed text-[#6B6459]">
                    The page you’re looking for doesn’t exist — but the journey continues back home.
                  </p>
                  <Link
                    to="/"
                    className="mt-6 inline-block rounded-xl bg-[#24407C] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF7F2] transition-all hover:bg-[#1C1A17]"
                  >
                    Back to Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>

        {/* System Status Footer */}
        <footer className="fixed bottom-0 w-full p-4 px-8 border-t border-[#E3DCCE] bg-[#FAF7F2]/80 backdrop-blur-sm flex justify-between items-center text-[10px] font-mono tracking-widest text-[#6B6459] uppercase z-[90]">
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 sm:flex">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Status: Online
            </span>
            <nav aria-label="Social media" className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/joshua-cordova-445442247" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#35579E]">LinkedIn</a>
              <a href="https://github.com/Iooping" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#35579E]">GitHub</a>
              <a href="https://www.instagram.com/orins.juice/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#35579E]">Instagram</a>
              <a href="https://www.facebook.com/joshua.cordova29/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#35579E]">Facebook</a>
            </nav>
          </div>
          <div className="hidden sm:block">
            © 2026 Joshua Cordova 柯亞哲 // Kaohsiung, Taiwan
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App; // This was the missing piece!