import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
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

const NAV = [
  { name: 'Home', path: '/', no: '01' },
  { name: 'About', path: '/about', no: '02' },
  { name: 'Experience', path: '/experience', no: '03' },
  { name: 'Projects', path: '/projects', no: '04' },
  { name: 'Gallery', path: '/gallery', no: '05' },
  { name: 'Contact', path: '/contact', no: '06' },
];

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#FAF7F2] text-[#1C1A17]">
        {/* Masthead — plain editorial top bar, no pill, no glow */}
        <header className="sticky top-0 z-[100] border-b border-[#DDD3BF] bg-[#FAF7F2]/95 backdrop-blur-sm">
          <div className="wrap flex items-center justify-between py-4">
            <Link to="/" className="serif text-xl tracking-tight">
              Joshua Cordova <span className="text-[#24407C]">柯亞哲</span>
            </Link>
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              {NAV.map((l) => (
                <NavLink key={l.path} to={l.path} end={l.path === '/'}
                  className={({ isActive }) =>
                    `text-[.68rem] font-semibold uppercase tracking-[.24em] ${isActive ? 'text-[#24407C] underline underline-offset-8' : 'text-[#45413A] hover:text-[#1C1A17]'}`}>
                  <span className="mr-1 text-[#6B6459]">{l.no}</span> {l.name}
                </NavLink>
              ))}
              <Link to="/resume" className="btn !px-4 !py-2">Résumé</Link>
            </nav>
            <button className="p-2 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {open && (
            <nav aria-label="Mobile" className="wrap border-t border-[#E7DFCE] py-4 lg:hidden">
              {NAV.map((l) => (
                <Link key={l.path} to={l.path} onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-semibold uppercase tracking-[.24em]">
                  <span className="mr-3 text-[#24407C]">{l.no}</span>{l.name}
                </Link>
              ))}
              <Link to="/resume" onClick={() => setOpen(false)}
                className="block py-3 text-sm font-semibold uppercase tracking-[.24em] text-[#24407C]">
                <span className="mr-3">07</span>Résumé
              </Link>
            </nav>
          )}
        </header>

        <main className="wrap pb-24 pt-12 md:pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={
              <div className="py-24 text-center">
                <p className="kicker">404</p>
                <h1 className="mt-4 text-5xl">This page drifted off course</h1>
                <p className="mx-auto mt-4 max-w-md text-[#45413A]">The page you’re looking for doesn’t exist — but the journey continues back home.</p>
                <Link to="/" className="btn mt-8">Back to Home</Link>
              </div>} />
          </Routes>
        </main>

        {/* Colophon footer — static, editorial */}
        <footer className="border-t-[3px] border-[#1C1A17]">
          <div className="wrap grid gap-10 py-12 md:grid-cols-3">
            <div>
              <p className="serif text-2xl">Joshua Cordova 柯亞哲</p>
              <p className="mt-2 max-w-xs text-sm text-[#6B6459]">Computer Engineer from Bacolod City, now in Kaohsiung — building systems, learning semiconductors.</p>
            </div>
            <nav aria-label="Social media" className="flex flex-col gap-2 text-sm">
              <span className="kicker kicker-ink mb-1">Elsewhere</span>
              <a className="hover:text-[#24407C]" href="https://www.linkedin.com/in/joshua-cordova-445442247" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a className="hover:text-[#24407C]" href="https://github.com/Iooping" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="hover:text-[#24407C]" href="https://www.instagram.com/orins.juice/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
              <a className="hover:text-[#24407C]" href="https://www.facebook.com/joshua.cordova29/" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
            </nav>
            <div className="text-sm text-[#6B6459] md:text-right">
              <p>Kaohsiung, Taiwan</p>
              <p className="mt-1">© 2026 Joshua Cordova</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
