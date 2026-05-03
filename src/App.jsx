import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from './components/Loader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Gallery from './components/Gallery.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const heroPlayedRef = useRef(false);

  useEffect(() => {
    if (!loaded) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-anim]').forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          opacity: 0, y: 50, duration: 0.8, ease: 'power3.out',
        });
      });
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      const bar = document.querySelector('.scroll-progress');
      if (bar) bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.dataset.section);
        });
      },
      { rootMargin: '-38% 0px -55% 0px' }
    );
    document.querySelectorAll('section[data-section]').forEach((s) => navObs.observe(s));

    if (!('ontouchstart' in window)) {
      document.querySelectorAll('.btn-magnetic').forEach((btn) => {
        const onMove = (e) => {
          const r = btn.getBoundingClientRect();
          gsap.to(btn, {
            x: (e.clientX - r.left - r.width / 2) * 0.24,
            y: (e.clientY - r.top - r.height / 2) * 0.24,
            duration: 0.3, ease: 'power2.out',
          });
        };
        const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1,0.4)' });
        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
      });
    }

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', onScroll);
      navObs.disconnect();
    };
  }, [loaded]);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero loaded={loaded} />
        <About />
        <Work />
        <Gallery />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
