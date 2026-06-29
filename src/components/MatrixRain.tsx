import { useEffect, useRef } from 'react';

const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>/{}[]|&^%$#@!';

interface Drop {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  length: number;
  chars: string[];
}

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let drops: Drop[] = [];

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / 20);
      drops = Array.from({ length: cols }, (_, i) => ({
        x: i * 20,
        y: Math.random() * canvas.height,
        speed: 1 + Math.random() * 3,
        opacity: 0.3 + Math.random() * 0.7,
        length: 5 + Math.floor(Math.random() * 20),
        chars: Array.from({ length: 30 }, () => chars[Math.floor(Math.random() * chars.length)]),
      }));
    }

    resize();
    window.addEventListener('resize', resize);

    function draw() {
      if (!canvas || !ctx) return;
      ctx.fillStyle = 'rgba(10, 10, 15, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '15px monospace';

      for (const drop of drops) {
        const head = Math.floor(drop.y / 20);
        for (let i = 0; i < drop.length; i++) {
          const char = drop.chars[(head + i) % drop.chars.length];
          const yi = drop.y - i * 20;
          if (yi < 0) continue;

          const alpha = i === 0 ? 1 : Math.max(0.05, 1 - i / drop.length);
          ctx.fillStyle = i === 0
            ? `rgba(180, 255, 180, ${drop.opacity})`
            : `rgba(0, 255, 65, ${alpha * drop.opacity * 0.6})`;
          ctx.fillText(char, drop.x, yi);
        }

        drop.y += drop.speed;
        if (drop.y - drop.length * 20 > canvas.height) {
          drop.y = 0;
          drop.speed = 1 + Math.random() * 3;
          drop.opacity = 0.3 + Math.random() * 0.7;
          drop.length = 5 + Math.floor(Math.random() * 20);
        }
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
