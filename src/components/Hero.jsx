import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Github, Mail, ArrowRight, Download } from 'lucide-react';
import D3Chart from './D3Chart.jsx';
import ThreeGlobe from './ThreeGlobe.jsx';

const STATS = [
  { num: 5, suffix: '+', label: 'YEARS\nEXPERIENCE', color: 'var(--accent-blue)' },
  { num: 6, suffix: '',  label: 'INDUSTRIES\nSERVED',  color: 'var(--accent-emerald)' },
  { num: 15, suffix: '+', label: 'PROJECTS\nDELIVERED', color: 'var(--accent-purple)' },
  { num: 50, suffix: '+', label: 'DASHBOARDS\n& REPORTS', color: 'var(--accent-amber)' },
];

const TICKER =
  'ARIMA · 4.2% MAPE ·· RAG · 96.4% ACCURACY ·· ANOMALY DETECTION · 35% FP REDUCTION ·· ETL · 80% EFFORT SAVED ·· DASHBOARDS · 50+ USERS ·· PYTHON · R · SQL · POWER BI ·· ';

export default function Hero({ loaded }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
      // 3D descent: words drop in from above with rotateX, scale tightens on land
      const tl = gsap.timeline();
      tl.from('.hero-eyebrow', {
          opacity: 0, y: -16, scale: 0.85, duration: 0.55, ease: 'back.out(1.6)',
        })
        .from('.hero-title span', {
          opacity: 0,
          y: -90,
          rotateX: -85,
          scale: 1.05,
          transformOrigin: '50% 50% -40px',
          stagger: 0.08,
          duration: 0.95,
          ease: 'power4.out',
        }, '-=0.15')
        .from('.hero-desc', { opacity: 0, y: 22, duration: 0.55 }, '-=0.4')
        .from('.hero-cta > *', { opacity: 0, y: 18, scale: 0.95, stagger: 0.12, duration: 0.5, ease: 'back.out(1.4)' }, '-=0.25')
        .from('.hero-social a', { opacity: 0, x: -16, stagger: 0.08, duration: 0.4 }, '-=0.25')
        .from('.hero-ticker', { opacity: 0, y: 12, duration: 0.5 }, '-=0.2')
        .from('.hero-right', {
          opacity: 0,
          x: 80,
          y: -30,
          rotateY: -18,
          rotateX: 8,
          scale: 0.9,
          transformOrigin: 'center center',
          duration: 1.2,
          ease: 'power3.out',
        }, '-=1.4')
        .from('.stat-card', {
          opacity: 0,
          y: 50,
          rotateX: -45,
          transformOrigin: '50% 100%',
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
        }, '-=0.7')
        .add(() => startCounters(), '-=0.3');

      // Parallax tilt: hero-right reacts to mouse, hero-orbs drift opposite — only desktop
      const right = rootRef.current?.querySelector('.hero-right');
      const orbs = rootRef.current?.querySelectorAll('.orb');
      const tiltQuickX = right ? gsap.quickTo(right, 'rotationY', { duration: 0.8, ease: 'power2.out' }) : null;
      const tiltQuickXr = right ? gsap.quickTo(right, 'rotationX', { duration: 0.8, ease: 'power2.out' }) : null;
      const orbQuickX = Array.from(orbs || []).map((o) => gsap.quickTo(o, 'x', { duration: 1.4, ease: 'power2.out' }));
      const orbQuickY = Array.from(orbs || []).map((o) => gsap.quickTo(o, 'y', { duration: 1.4, ease: 'power2.out' }));

      const onMouseMove = (e) => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const nx = (e.clientX - w / 2) / (w / 2); // -1..1
        const ny = (e.clientY - h / 2) / (h / 2);
        if (tiltQuickX) tiltQuickX(nx * 6);
        if (tiltQuickXr) tiltQuickXr(-ny * 4);
        orbQuickX.forEach((q, i) => q((i + 1) * nx * -14));
        orbQuickY.forEach((q, i) => q((i + 1) * ny * -10));
      };

      if (!('ontouchstart' in window) && window.innerWidth > 900) {
        if (right) gsap.set(right, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
        window.addEventListener('mousemove', onMouseMove);
      }

      // Subtle continuous float on hero-right after entry
      gsap.to('.hero-right', {
        y: -8,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.6,
      });

      return () => window.removeEventListener('mousemove', onMouseMove);
    }, rootRef);
    return () => ctx.revert();
  }, [loaded]);

  const startCounters = () => {
    document.querySelectorAll('.count-up').forEach((el) => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.5,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; },
      });
    });
  };

  const goWork = (e) => {
    e.preventDefault();
    document.querySelector('[data-section="work"]')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" data-section="home" ref={rootRef}>
      <div className="hero-orbs">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>
      <div className="hero-scanline" />

      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <span className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              Available for Opportunities
            </span>

            <h1 className="hero-title">
              <span>Research</span> <span>Data</span><br />
              <span>Analyst</span><br />
              <span className="gradient-text">&amp; AI Engineer</span>
            </h1>

            <p className="hero-desc">
              Turning complex, multi-source data into models, dashboards, and systems that drive real decisions.
            </p>

            <div className="hero-cta">
              <a href="#work" className="btn btn-primary btn-magnetic" onClick={goWork}>
                View My Work <ArrowRight size={16} />
              </a>
              <a href="/resume.pdf" download className="btn btn-outline btn-magnetic">
                <Download size={16} />
                Download Resume
              </a>
            </div>

            <div className="hero-social">
              <a href="https://www.linkedin.com/in/saira-gillani/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
              <a href="https://github.com/sairagillani18k" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={22} />
              </a>
              <a href="mailto:gillani.saira002@gmail.com" aria-label="Email">
                <Mail size={22} />
              </a>
            </div>

            <div className="hero-ticker">
              <span className="hero-ticker-track">{TICKER.repeat(2)}</span>
            </div>
          </div>

          <div className="hero-right">
            <D3Chart />
            <ThreeGlobe />
          </div>
        </div>

        <div className="hero-stats">
          {STATS.map((s) => (
            <div className="stat-card" key={s.label} style={{ '--stat-color': s.color }}>
              <div className="stat-card-num count-up" data-target={s.num} data-suffix={s.suffix}>0</div>
              <div className="stat-card-label">
                {s.label.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
