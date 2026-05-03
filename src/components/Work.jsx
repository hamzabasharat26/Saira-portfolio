import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects.js';
import ProjectModal from './ProjectModal.jsx';

function AnimatedThumb() {
  return (
    <div className="animated-thumb">
      <span className="animated-thumb-label">// ARIMA MODEL ACTIVE</span>
      <svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="amberFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g>
          {[0.25, 0.5, 0.75].map((y) => (
            <line
              key={y}
              x1="0"
              x2="400"
              y1={200 * y}
              y2={200 * y}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          ))}
        </g>
        <path
          d="M0,140 C40,120 70,150 110,130 S180,90 220,110 280,80 320,70 380,55 400,50"
          fill="url(#amberFill)"
          stroke="none"
        />
        <path
          d="M0,140 C40,120 70,150 110,130 S180,90 220,110 280,80 320,70 380,55 400,50"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
          style={{
            strokeDasharray: 1200,
            strokeDashoffset: 1200,
            animation: 'drawLine 3s ease-out forwards',
          }}
        />
        <path
          d="M400,50 L420,46"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="1.5"
          strokeDasharray="6,4"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        scrollTrigger: { trigger: '.work-grid', start: 'top 82%', once: true },
        opacity: 0,
        y: 45,
        stagger: 0.07,
        duration: 0.75,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" data-section="work" ref={rootRef}>
      <div className="container">
        <span className="eyebrow">// SELECTED.WORK</span>
        <h2 className="section-heading">Projects</h2>
        <p className="section-subtitle">
          11 projects across 6 industries — statistical research, fraud analytics, enterprise AI, and computer vision.
        </p>

        <div className="work-grid">
          {projects.map((p) => (
            <article
              key={p.id}
              className={`project-card ${p.size}`}
              style={{ '--card-accent': p.accent }}
              onClick={() => setActive(p)}
            >
              <div className="project-image">
                {p.animatedCard ? (
                  <AnimatedThumb />
                ) : (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.opacity = 0.3; }}
                  />
                )}
              </div>
              <div className="project-accent-bar" />
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-num">[{p.number}]</span>
                  {p.tags.slice(0, 3).map((t) => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-short">{p.short}</p>
                <div className="project-actions">
                  <span className="project-link">
                    View Details <ArrowRight size={12} />
                  </span>
                  {p.liveDemo && (
                    <a
                      className="project-link"
                      style={{ color: 'var(--accent-emerald)' }}
                      href={p.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live Demo <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
