import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const STATUSES = ['LOADING DATA...', 'INITIALIZING...', 'READY'];

export default function Loader({ onComplete }) {
  const ref = useRef(null);
  const [status, setStatus] = useState(STATUSES[0]);

  useEffect(() => {
    const t1 = setTimeout(() => setStatus(STATUSES[1]), 600);
    const t2 = setTimeout(() => setStatus(STATUSES[2]), 1200);
    const t3 = setTimeout(() => {
      gsap.to(ref.current, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => onComplete?.(),
      });
    }, 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="loader-isg">ISG</div>
      <div className="loader-bar"><div className="loader-bar-fill" /></div>
      <div className="loader-status">{status}</div>
    </div>
  );
}
