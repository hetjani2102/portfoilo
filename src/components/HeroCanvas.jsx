import React, { useEffect, useRef } from 'react';

/**
 * Lightweight dotted orbital field — automatically pauses when scrolled
 * out of view so page scrolling stays silky smooth at 60fps.
 */
export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let isVisible = true;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = (canvas.width = canvas.offsetWidth * dpr);
    let height = (canvas.height = canvas.offsetHeight * dpr);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const COUNT = 150;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    const handleResize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
    };

    const handleMove = (e) => {
      pointer.tx = ((e.clientX / window.innerWidth) * 2 - 1) * 0.3;
      pointer.ty = ((e.clientY / window.innerHeight) * 2 - 1) * 0.22;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animId === null) {
          animId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMove, { passive: true });

    let t = 0;
    const draw = () => {
      if (!isVisible) {
        animId = null;
        return;
      }
      t += 0.0024;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.65;
      const cy = height * 0.48;
      const scale = Math.min(width, height) * 0.44;
      const cosY = Math.cos(t + pointer.x);
      const sinY = Math.sin(t + pointer.x);
      const cosX = Math.cos(0.28 + pointer.y);
      const sinX = Math.sin(0.28 + pointer.y);

      ctx.strokeStyle = 'rgba(216, 255, 75, 0.08)';
      ctx.lineWidth = dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.1, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const persp = 2.6 / (2.6 - z2);
        const px = cx + x1 * scale * persp;
        const py = cy + y2 * scale * persp;
        const depth = (z2 + 1) / 2;
        const size = (0.9 + depth * 1.55) * dpr;

        if (i % 13 === 0 && depth > 0.58) {
          ctx.fillStyle = `rgba(216, 255, 75, ${0.78 * depth})`;
        } else {
          ctx.fillStyle = `rgba(244, 243, 238, ${0.04 + depth * 0.2})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
      aria-hidden="true"
    />
  );
}
