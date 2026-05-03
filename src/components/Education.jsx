import { GraduationCap, Cog } from 'lucide-react';
import { education } from '../data/experience.js';

const ICONS = { cap: GraduationCap, cog: Cog };

export default function Education() {
  return (
    <section id="education" data-section="education">
      <div className="container">
        <span className="eyebrow">// EDUCATION</span>
        <h2 className="section-heading">Academic Background</h2>

        <div className="edu-grid">
          {education.map((e) => {
            const Icon = ICONS[e.iconType] || GraduationCap;
            return (
              <div
                key={e.title}
                className="edu-card"
                data-anim
                style={{ '--edu-color': e.color }}
              >
                <Icon size={32} className="edu-icon" />
                <div className="edu-label">{e.label}</div>
                <h3 className="edu-title">{e.title}</h3>
                <div className="edu-focus">Focus: {e.focus}</div>
                <p className="edu-desc">{e.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
