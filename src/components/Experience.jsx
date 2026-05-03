import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../data/experience.js';

export default function Experience() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 72%',
            end: 'bottom 28%',
            scrub: 1.5,
          },
        }
      );

      gsap.utils.toArray('.timeline-card-wrap').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 87%', once: true },
          opacity: 0,
          x: i % 2 === 0 ? -80 : 80,
          duration: 0.88,
          ease: 'power3.out',
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" data-section="experience" className="experience-section" ref={rootRef}>
      <div className="container">
        <span className="eyebrow">// CAREER.TIMELINE</span>
        <h2 className="section-heading">Experience</h2>
        <p className="section-subtitle">
          Five years across logistics, engineering, academic research, fintech, and operations.
        </p>

        <div className="timeline">
          <div className="timeline-line" />
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`timeline-item timeline-card-wrap ${i % 2 === 1 ? 'right' : ''}`}
            >
              <div className="timeline-node" style={{ background: exp.accent }} />
              <div className="timeline-card" style={{ '--card-accent': exp.accent }}>
                <div className="timeline-period">{exp.period} · {exp.industry}</div>
                <h3 className="timeline-role">{exp.role}</h3>
                <div className="timeline-company">{exp.company}</div>
                <ul>
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
