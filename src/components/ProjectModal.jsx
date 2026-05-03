import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, AlertCircle, Workflow, Wrench, Lightbulb, TrendingUp, ExternalLink } from 'lucide-react';

const SECTIONS = [
  { key: 'problem',  label: 'Problem',     Icon: AlertCircle },
  { key: 'approach', label: 'Approach',    Icon: Workflow },
  { key: 'tools',    label: 'Tools Used',  Icon: Wrench },
  { key: 'insights', label: 'Key Insights', Icon: Lightbulb },
  { key: 'impact',   label: 'Impact',      Icon: TrendingUp },
];

export default function ProjectModal({ project, onClose }) {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(
      modalRef.current,
      { scale: 0.93, opacity: 0, y: 26 },
      { scale: 1, opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }
    );

    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project]);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      scale: 0.93, opacity: 0, y: 26, duration: 0.3, ease: 'power2.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.3, onComplete: () => onClose?.(),
    });
  };

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div
        className="modal"
        ref={modalRef}
        style={{ '--card-accent': project.accent }}
      >
        <button className="modal-close" onClick={handleClose} aria-label="Close">
          <X size={16} />
        </button>
        <div className="modal-num">{project.number} / {project.tags?.[0]?.toUpperCase()}</div>
        <h3 className="modal-title">{project.title}</h3>
        <div className="modal-tags">
          {project.tags.map((t) => (
            <span key={t} className="project-tag">{t}</span>
          ))}
        </div>

        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            style={{ marginBottom: 22 }}
          >
            <ExternalLink size={14} /> Open Live Demo
          </a>
        )}

        {SECTIONS.map(({ key, label, Icon }) => (
          <div className="modal-section" key={key}>
            <div className="modal-section-head">
              <Icon size={12} /> {label}
            </div>
            <div className="modal-section-body">{project[key]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
