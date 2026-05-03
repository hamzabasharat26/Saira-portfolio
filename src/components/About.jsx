import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const COMPETENCIES = [
  'Statistical Analysis & Research Design',
  'Time-Series & Longitudinal Analysis',
  'Regression & Forecasting Models',
  'Anomaly Detection & Fraud Analytics',
  'Computer Vision & AI Automation',
  'Data Validation & Quality Assurance',
  'Dashboard Development & KPI Tracking',
  'Enterprise AI & RAG Systems',
  'NLP & Text Analytics',
  'Predictive Maintenance & IoT Analytics',
  'Reproducible Research & Documentation',
  'Cross-functional Collaboration',
];

const INDUSTRIES = [
  { label: 'Logistics & Marine',    pct: 85, color: 'var(--accent-blue)' },
  { label: 'Engineering & AI',      pct: 70, color: 'var(--accent-purple)' },
  { label: 'Academic Research',     pct: 90, color: 'var(--accent-emerald)' },
  { label: 'Fintech & Payments',    pct: 55, color: 'var(--accent-amber)' },
  { label: 'Operations',            pct: 62, color: 'var(--accent-rose)' },
  { label: 'AI / ML Systems',       pct: 88, color: 'var(--accent-sky)' },
];

const FOOTPRINT = [
  { num: '5',   label: 'Programming Languages' },
  { num: '8',   label: 'BI & Analytics Tools' },
  { num: '3',   label: 'ML Model Families' },
  { num: '12+', label: 'Published Analyses' },
  { num: '10+', label: 'Production Projects' },
];

export default function About() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.industry-bar-fill').forEach((bar, i) => {
        const target = bar.dataset.pct + '%';
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: target,
            duration: 1.0,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: bar, start: 'top 88%', once: true },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" data-section="about" ref={rootRef}>
      <div className="container">
        <span className="eyebrow">// ABOUT.ME</span>
        <h2 className="section-heading">Turning Data Into Decisions</h2>

        <div className="about-grid" style={{ marginBottom: 22 }}>
          <div className="bento" data-anim>
            <h3>// PROFILE</h3>
            <p className="about-bio">
              Research Data Analyst with 5+ years of experience in statistical analysis, data management,
              and reproducible research across large-scale datasets. I specialize in regression modeling,
              time-series forecasting, longitudinal analysis, and building data validation frameworks that
              ensure analytical integrity. My work spans six industries — from ARIMA forecasting models
              and fraud detection systems to enterprise AI platforms and computer vision pipelines.
              I thrive at the intersection of rigorous statistical methodology and practical business impact.
            </p>
            <div className="competency-pills">
              {COMPETENCIES.map((c) => (
                <span key={c} className="pill">{c}</span>
              ))}
            </div>
          </div>

          <div className="bento" data-anim>
            <h3>// INDUSTRIES SERVED</h3>
            {INDUSTRIES.map((ind) => (
              <div key={ind.label} className="industry-bar">
                <div className="industry-bar-label">
                  <span>{ind.label}</span>
                  <span>{ind.pct}%</span>
                </div>
                <div className="industry-bar-track">
                  <div
                    className="industry-bar-fill"
                    data-pct={ind.pct}
                    style={{ '--bar-color': ind.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-grid row2" style={{ gridTemplateColumns: '40fr 60fr' }}>
          <div className="bento" data-anim>
            <h3>// TECHNICAL FOOTPRINT</h3>
            <div className="footprint-grid">
              {FOOTPRINT.map((f) => (
                <div key={f.label}>
                  <span className="footprint-num">{f.num}</span>
                  <span className="footprint-label">{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bento location-tile" data-anim>
            <h3>// LOCATION</h3>
            <p className="location-headline">📍 Seattle, WA</p>
            <p className="location-sub">Open to Remote &amp; Hybrid Roles</p>
            <div className="location-map">
              <svg viewBox="0 0 400 130" width="100%" height="100%" aria-hidden="true">
                <path
                  d="M30,55 Q60,40 95,55 L120,50 L150,65 L180,55 L220,72 L260,60 L300,68 L340,55 L370,62"
                  fill="none"
                  stroke="var(--border-hover)"
                  strokeWidth="1.5"
                />
                <path
                  d="M30,75 Q70,90 110,80 L160,90 L210,82 L260,95 L320,85 L370,90"
                  fill="none"
                  stroke="var(--border-hover)"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                <circle cx="60" cy="48" r="6" fill="var(--accent-blue)">
                  <animate attributeName="r" values="6;10;6" dur="2.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.6;1" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="60" cy="48" r="3" fill="var(--accent-blue)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
