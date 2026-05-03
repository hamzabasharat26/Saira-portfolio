import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const overlayRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(imgRef.current, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out' });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(imgRef.current, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.25 });
    }
  }, [index]);

  const cur = images[index];
  return (
    <div className="lightbox" ref={overlayRef} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
      <button className="lightbox-prev" onClick={onPrev} aria-label="Previous"><ChevronLeft size={22} /></button>
      <button className="lightbox-next" onClick={onNext} aria-label="Next"><ChevronRight size={22} /></button>
      <img ref={imgRef} src={cur.src} alt={cur.label} />
      <div className="lightbox-counter">{index + 1} / {images.length}</div>
    </div>
  );
}
