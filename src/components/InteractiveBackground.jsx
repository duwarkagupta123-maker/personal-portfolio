import { useEffect, useRef } from 'react';

export default function InteractiveBackground({ darkMode = true }) {
  const canvasRef = useRef(null);
  const darkRef = useRef(darkMode);

  useEffect(() => {
    darkRef.current = darkMode;
  }, [darkMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const mouse = { x: -9999, y: -9999, active: false };
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    const DARK_COLORS = ['#60A5FA', '#3B82F6', '#0145F2', '#EDF1F5'];
    const LIGHT_COLORS = ['#0145F2', '#2563EB', '#1D4ED8', '#0B1221'];
    const PARTICLE_COUNT = Math.min(85, Math.max(45, Math.floor((width * height) / 18000)));

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      radius: Math.random() * 2 + 1.2,
      colorIdx: Math.floor(Math.random() * 4),
      pulse: Math.random() * Math.PI * 2,
    }));

    const drawGrid = () => {
      const gap = 52;
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += gap) {
        for (let y = 0; y < height; y += gap) {
          let alpha = 0.08;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 220) {
              alpha = 0.08 + (1 - dist / 220) * 0.38;
            }
          }
          ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    };

    const animate = () => {
      const isDark = darkRef.current;
      // Deep Cobalt (#071330) in dark mode, Canvas Cloud (#EDF1F5) in light mode
      ctx.fillStyle = isDark ? '#071330' : '#EDF1F5';
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural dot matrix illuminated by cursor
      drawGrid();

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.pulse += 0.03;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Gentle magnetic attraction/repulsion near cursor
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 190 && dist > 1) {
            p.x += (dx / dist) * 0.45;
            p.y += (dy / dist) * 0.45;
          }
        }

        const glowRadius = p.radius + Math.sin(p.pulse) * 0.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, glowRadius), 0, Math.PI * 2);
        ctx.fillStyle = isDark ? DARK_COLORS[p.colorIdx] : LIGHT_COLORS[p.colorIdx];
        ctx.fill();

        // Connect particle-to-particle
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 135) {
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${(1 - dist / 135) * 0.32})`
              : `rgba(1, 69, 242, ${(1 - dist / 135) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Connect particle-to-cursor
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 185) {
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${(1 - dist / 185) * 0.58})`
              : `rgba(1, 69, 242, ${(1 - dist / 185) * 0.45})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
