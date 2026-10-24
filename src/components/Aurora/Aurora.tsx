import React, { useEffect, useRef } from 'react';
import styles from './Aurora.module.css';

/**
 * Realistic Mesh Gradient Aurora — WebGL-quality canvas animation
 * Soft blobs move continuously, blending into each other.
 */
const Aurora: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let W = 0, H = 0;

    const blobs = [
      { x: 0.2, y: 0.15, r: 0.45, vx: 0.0004, vy: 0.0003, color: [245, 180, 200] },
      { x: 0.8, y: 0.2,  r: 0.4,  vx: -0.0003, vy: 0.0005, color: [240, 210, 150] },
      { x: 0.5, y: 0.6,  r: 0.5,  vx: 0.0005, vy: -0.0002, color: [230, 190, 220] },
      { x: 0.15, y: 0.8, r: 0.35, vx: 0.0003, vy: -0.0004, color: [250, 200, 180] },
      { x: 0.85, y: 0.75,r: 0.38, vx: -0.0004, vy: 0.0003, color: [220, 200, 240] },
    ];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'multiply';

      blobs.forEach((b) => {
        // gentle orbit motion
        b.x += b.vx + Math.sin(t * 0.0003 + b.r * 10) * 0.0002;
        b.y += b.vy + Math.cos(t * 0.0004 + b.r * 8) * 0.00015;

        // wrap around
        if (b.x < -0.3) b.x = 1.3;
        if (b.x > 1.3)  b.x = -0.3;
        if (b.y < -0.3) b.y = 1.3;
        if (b.y > 1.3)  b.y = -0.3;

        const cx = b.x * W;
        const cy = b.y * H;
        const radius = b.r * Math.max(W, H);

        // breathe effect
        const breathe = 1 + Math.sin(t * 0.001 + b.r * 20) * 0.08;
        const r = radius * breathe;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const [cr, cg, cb] = b.color;
        grad.addColorStop(0, `rgba(${cr},${cg},${cb},0.4)`);
        grad.addColorStop(0.4, `rgba(${cr},${cg},${cb},0.2)`);
        grad.addColorStop(0.7, `rgba(${cr},${cg},${cb},0.08)`);
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      });

      ctx.globalCompositeOperation = 'source-over';
      animRef.current = requestAnimationFrame(draw);
    };

    resize();
    animRef.current = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.aurora}
      aria-hidden="true"
    />
  );
};

export default Aurora;
