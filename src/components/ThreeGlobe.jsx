import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { Globe } from 'lucide-react';

export default function ThreeGlobe() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.innerWidth < 640
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    if (!canvasRef.current || !wrapRef.current) return;

    const wrap = wrapRef.current;
    const W = wrap.clientWidth;
    const H = 180;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.z = 2.8;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H, false);

    // Fibonacci sphere points
    const N = 900;
    const positions = new Float32Array(N * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      positions[i * 3]     = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.018,
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);

    // Hot spots (20 random)
    const hotN = 20;
    const hotPositions = new Float32Array(hotN * 3);
    const hotIdxs = [];
    for (let i = 0; i < hotN; i++) {
      const idx = Math.floor(Math.random() * N);
      hotIdxs.push(idx);
      hotPositions[i * 3]     = positions[idx * 3];
      hotPositions[i * 3 + 1] = positions[idx * 3 + 1];
      hotPositions[i * 3 + 2] = positions[idx * 3 + 2];
    }
    const hotGeo = new THREE.BufferGeometry();
    hotGeo.setAttribute('position', new THREE.BufferAttribute(hotPositions, 3));
    const hotMat = new THREE.PointsMaterial({
      size: 0.035,
      color: 0x8b5cf6,
      transparent: true,
      opacity: 1.0,
      sizeAttenuation: true,
    });
    const hotPoints = new THREE.Points(hotGeo, hotMat);

    // Connection lines (10 random pairs of hotspots)
    const linePositions = [];
    for (let i = 0; i < 10; i++) {
      const a = hotIdxs[Math.floor(Math.random() * hotN)];
      const b = hotIdxs[Math.floor(Math.random() * hotN)];
      linePositions.push(
        positions[a * 3], positions[a * 3 + 1], positions[a * 3 + 2],
        positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]
      );
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.2,
    });
    const lineSegs = new THREE.LineSegments(lineGeo, lineMat);

    const globe = new THREE.Group();
    globe.add(points);
    globe.add(hotPoints);
    globe.add(lineSegs);
    scene.add(globe);

    gsap.set(globe.scale, { x: 0.01, y: 0.01, z: 0.01 });
    gsap.to(globe.scale, { x: 1, y: 1, z: 1, duration: 1.6, ease: 'power2.out' });

    let running = true;
    const start = Date.now();
    const tick = () => {
      if (!running) return;
      globe.rotation.y += 0.004;
      globe.rotation.x = Math.sin((Date.now() - start) * 0.0003) * 0.12;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);

    const onResize = () => {
      const w = wrap.clientWidth;
      camera.aspect = w / H;
      camera.updateProjectionMatrix();
      renderer.setSize(w, H, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(wrap);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      hotGeo.dispose();
      hotMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, [isMobile]);

  return (
    <div className="viz-section" ref={wrapRef}>
      <div className="viz-header">
        <span>GLOBAL DATA NETWORK</span>
        <span className="viz-header-live">● ACTIVE</span>
      </div>
      {isMobile ? (
        <div className="globe-fallback">
          <Globe size={84} strokeWidth={1.2} />
        </div>
      ) : (
        <canvas ref={canvasRef} className="three-globe-canvas" />
      )}
      <div className="viz-footer">
        GLOBAL DATA FOOTPRINT · 6 INDUSTRIES · 5+ YEARS
      </div>
    </div>
  );
}
