import { useEffect, useRef } from 'react';
import './ParticleCanvas.css';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
}

const ParticleCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W: number, H: number;
    const particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    const N = 100;
    const LINK = 155;
    const MDIST = 190;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const rnd = (a: number, b: number) => Math.random() * (b - a) + a;

    const init = () => {
      resize();
      particles.length = 0;
      for (let i = 0; i < N; i++) {
        particles.push({
          x: rnd(0, W),
          y: rnd(0, H),
          vx: rnd(-0.3, 0.3),
          vy: rnd(-0.3, 0.3),
          r: rnd(1.1, 2.6),
          a: rnd(0.25, 0.75),
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const loop = () => {
      ctx.clearRect(0, 0, W, H);

      // Subtle gradient wash
      const g = ctx.createRadialGradient(W * 0.5, H * 0.35, 0, W * 0.5, H * 0.35, H);
      g.addColorStop(0, 'rgba(50,10,90,.06)');
      g.addColorStop(1, 'rgba(6,4,15,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Update and draw particles
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const mx = p.x - mouse.x;
        const my = p.y - mouse.y;
        const md = Math.sqrt(mx * mx + my * my);

        if (md < MDIST) {
          const f = ((MDIST - md) / MDIST) * 1.8;
          p.x += (mx / md) * f;
          p.y += (my / md) * f;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.28);
        ctx.fillStyle = `rgba(168,85,247,${p.a})`;
        ctx.fill();
      }

      // Draw connections
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d < LINK) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(124,58,237,${(1 - d / LINK) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Mouse lines
      let cnt = 0;
      for (let i = 0; i < N && cnt < 6; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);

        if (d < MDIST) {
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = `rgba(192,132,252,${(1 - d / MDIST) * 0.55})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
          cnt++;
        }
      }

      requestAnimationFrame(loop);
    };

    init();
    window.addEventListener('resize', resize);
    document.addEventListener('mousemove', handleMouseMove);
    loop();

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas id="bgCanvas" ref={canvasRef} />;
};

export default ParticleCanvas;
