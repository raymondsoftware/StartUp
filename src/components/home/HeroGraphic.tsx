import { useEffect, useRef } from 'react';

// Animated node network shown beside the homepage hero.

type Node = { x: number; y: number; vx: number; vy: number; r: number; pulse: number };
type Edge = { a: number; b: number; alpha: number; dir: number };

export default function HeroGraphic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    let t = 0;

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const NODE_COUNT = 18;
    const nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 2 + Math.random() * 3,
      pulse: Math.random() * Math.PI * 2,
    }));

    const edges: Edge[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.sqrt(dx * dx + dy * dy) < W * 0.35) {
          edges.push({ a: i, b: j, alpha: Math.random(), dir: Math.random() > 0.5 ? 1 : -1 });
        }
      }
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, W, H);
      t += 0.008;

      // Move nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }

      // Draw edges
      for (const e of edges) {
        const na = nodes[e.a];
        const nb = nodes[e.b];
        const alpha = 0.08 + 0.12 * Math.sin(t * e.dir + e.alpha);
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = `rgba(0,194,224,${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Travelling dot along edge
        const progress = (Math.sin(t * 0.7 + e.alpha) + 1) / 2;
        const px = na.x + (nb.x - na.x) * progress;
        const py = na.y + (nb.y - na.y) * progress;
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,194,224,${alpha * 2.5})`;
        ctx.fill();
      }

      // Draw nodes
      for (const n of nodes) {
        const pulse = 0.4 + 0.6 * Math.sin(t * 1.2 + n.pulse);
        const nr = Math.max(0.1, n.r * pulse);
        ctx.beginPath();
        ctx.arc(n.x, n.y, nr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,194,224,${0.5 * pulse})`;
        ctx.fill();
        // Glow ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(0.1, nr * 2.5), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,194,224,${0.08 * pulse})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full opacity-80"
      aria-hidden="true"
    />
  );
}
