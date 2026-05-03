import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Sun, Moon, Download, Menu, X } from 'lucide-react';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'light' : 'dark'
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pillRef = useRef(null);
  const linksRef = useRef(null);
  const themeIconRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    if (!linksRef.current || !pillRef.current) return;
    const link = linksRef.current.querySelector(`[data-nav="${activeSection}"]`);
    if (!link) {
      pillRef.current.classList.remove('visible');
      return;
    }
    pillRef.current.classList.add('visible');
    gsap.to(pillRef.current, {
      left: link.offsetLeft,
      width: link.offsetWidth,
      duration: 0.35,
      ease: 'power2.out',
    });
  }, [activeSection]);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('light');
    const next = document.documentElement.classList.contains('light') ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('isg-theme', next);
    if (themeIconRef.current) {
      gsap.fromTo(
        themeIconRef.current,
        { rotation: 0 },
        { rotation: 180, duration: 0.4, ease: 'power2.out' }
      );
    }
  };

  const handleNav = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    const target = document.querySelector(`[data-section="${id}"]`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <div className="nav-brand">
            <span className="nav-brand-isg">ISG</span>
            <span className="nav-brand-name">Ismat Saira Gillani</span>
          </div>

          <div className="nav-links" ref={linksRef}>
            <span className="nav-pill" ref={pillRef} aria-hidden="true" />
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                data-nav={l.id}
                className={activeSection === l.id ? 'active' : ''}
                onClick={(e) => handleNav(e, l.id)}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              aria-label="Toggle theme"
              onClick={toggleTheme}
            >
              <span className="theme-icon" ref={themeIconRef}>
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              </span>
            </button>
            <a className="btn-resume" href="/resume.pdf" download>
              <Download size={14} />
              Resume
            </a>
            <button
              className="nav-burger"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-overlay" onClick={() => setDrawerOpen(false)} />
        <div className="mobile-drawer-panel">
          <button
            className="theme-toggle"
            style={{ position: 'absolute', top: 20, right: 20 }}
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => handleNav(e, l.id)}>
              {l.label}
            </a>
          ))}
          <a
            className="btn-resume"
            href="/resume.pdf"
            download
            style={{ marginTop: 16, justifyContent: 'center' }}
          >
            <Download size={14} />
            Resume
          </a>
        </div>
      </div>
    </>
  );
}
