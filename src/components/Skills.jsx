import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { skillCategories } from '../data/skills.js';
import TerminalTile from './TerminalTile.jsx';

export default function Skills() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-card, .terminal-tile', {
        scrollTrigger: { trigger: '.skills-grid', start: 'top 82%', once: true },
        opacity: 0,
        y: 40,
        scale: 0.97,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power2.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" data-section="skills" ref={rootRef}>
      <div className="container">
        <span className="eyebrow">// TOOLS.AND.STACK</span>
        <h2 className="section-heading">Tools of the Trade</h2>
        <p className="section-subtitle">
          The stack I rely on, organized by where it shows up in the work — not by self-rated proficiency scores.
        </p>

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className={`skill-card ${cat.span === 2 ? 'span-2' : ''}`}
              style={{ '--skill-color': cat.color }}
            >
              <span className="skill-icon">{cat.icon}</span>
              <div className="skill-cat-label">// {cat.label.toUpperCase()}</div>
              <h3 className="skill-cat-title">{cat.label}</h3>
              <div className="skill-pills">
                {cat.skills.map((s) => (
                  <span key={s} className="pill">{s}</span>
                ))}
              </div>
            </div>
          ))}
          <TerminalTile />
        </div>
      </div>
    </section>
  );
}
