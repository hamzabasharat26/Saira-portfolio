import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Lightbox from './Lightbox.jsx';

const TILES = [
  { src: '/images/nexusai-demo.png',     label: 'NexusAI RAG Platform · Live Demo Interface' },
  { src: '/images/Home.png',             label: 'KPI Operations Dashboard · Power BI' },
  { src: '/images/Expenses.png',         label: 'Expense Analytics · Financial Intelligence' },
  { src: '/images/Personal Finance.png', label: 'Personal Finance Dashboard · Multi-KPI' },
  { src: '/images/Dashboard 2.png',      label: 'Budget Controlling · Variance Analysis' },
  { src: '/images/Line Dancing.png',     label: 'Line Chart Variations · Data Visualization Reference' },
  { src: '/images/BBLC 11.png',          label: 'Big Book of Line Charts · Chart Design Library' },
];

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-tile', {
        scrollTrigger: { trigger: '.gallery-grid', start: 'top 82%', once: true },
        opacity: 0,
        y: 40,
        stagger: 0.07,
        duration: 0.75,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" data-section="gallery" ref={rootRef}>
      <div className="container">
        <span className="eyebrow">// DASHBOARDS.AND.VISUALIZATIONS</span>
        <h2 className="section-heading">Visual Analytics Portfolio</h2>
        <p className="section-subtitle">
          Selected dashboards, financial intelligence views, and visualization references from production work.
        </p>

        <div className="gallery-grid">
          {TILES.map((t, i) => (
            <div
              key={t.src}
              className="gallery-tile"
              onClick={() => setLightboxIdx(i)}
            >
              <img src={t.src} alt={t.label} loading="lazy" />
              <div className="gallery-overlay">
                <span>{t.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          images={TILES}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onPrev={() => setLightboxIdx((i) => (i - 1 + TILES.length) % TILES.length)}
          onNext={() => setLightboxIdx((i) => (i + 1) % TILES.length)}
        />
      )}
    </section>
  );
}
