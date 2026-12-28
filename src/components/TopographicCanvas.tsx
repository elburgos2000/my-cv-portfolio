import React, { useEffect, useRef } from 'react';

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export const TopographicCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spacing = 34;
    const influenceRadius = 150;
    const pushStrength = 10;
    const spring = 0.08;
    const damping = 0.78;

    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;

      for (let y = offsetY; y <= height; y += spacing) {
        for (let x = offsetX; x <= width; x += spacing) {
          dots.push({ baseX: x, baseY: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (!prefersReducedMotion && pointer.active) {
          const dx = d.baseX - pointer.x;
          const dy = d.baseY - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 0.001 && dist < influenceRadius) {
            const force = (1 - dist / influenceRadius) * pushStrength;
            const targetX = d.baseX + (dx / dist) * force;
            const targetY = d.baseY + (dy / dist) * force;
            d.vx += (targetX - d.x) * spring;
            d.vy += (targetY - d.y) * spring;
          } else {
            d.vx += (d.baseX - d.x) * spring;
            d.vy += (d.baseY - d.y) * spring;
          }
        } else {
          d.vx += (d.baseX - d.x) * spring;
          d.vy += (d.baseY - d.y) * spring;
        }

        d.vx *= damping;
        d.vy *= damping;
        d.x += d.vx;
        d.y += d.vy;

        // Topographical elevation wave (subtle architectural contour)
        const wave =
          Math.sin(d.baseX * 0.009 + d.baseY * 0.006) *
          Math.cos(d.baseY * 0.011 - d.baseX * 0.004);
        const displacement = Math.hypot(d.x - d.baseX, d.y - d.baseY);
        const alpha = Math.min(0.26, 0.075 + Math.max(0, wave) * 0.065 + displacement * 0.015);
        const radius = displacement > 1.2 ? 1.25 : 1.0;

        ctx.fillStyle = `rgba(250, 250, 250, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handleMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    buildGrid();
    render();

    window.addEventListener('resize', buildGrid);
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
};
