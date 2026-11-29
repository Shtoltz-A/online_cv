import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  c: string;
}
interface Pulse {
  a: number;
  b: number;
  t: number;
  speed: number;
  color: string;
}

/**
 * Ambient neural/signal network. Nodes drift, links form by proximity,
 * bright pulses travel along links (telecom packets meets neurons).
 * Pointer gently attracts nearby nodes and lights local links.
 */
export default function NeuralCanvas({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 1.75);
    const LINK = 150;
    const MOUSE_R = 190;
    let W = 1;
    let H = 1;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let running = false;
    let inViewport = true;
    let last = performance.now();
    let lastPulse = 0;

    const nodeColors = ["#38e1ff", "#38e1ff", "#38e1ff", "#55f28e", "#ffb454"];
    const pulseColors = ["#55f28e", "#38e1ff", "#ffb454"];

    const init = () => {
      const rect = wrap.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.round(Math.min(88, Math.max(36, (W * H) / 21000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 26,
        vy: (Math.random() - 0.5) * 26,
        r: 1 + Math.random() * 1.4,
        c: nodeColors[Math.floor(Math.random() * nodeColors.length)],
      }));
      pulses = [];
    };

    const drawFrame = (dt: number, now: number) => {
      ctx.clearRect(0, 0, W, H);

      // move
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -20) n.x = W + 20;
        if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20;
        if (n.y > H + 20) n.y = -20;
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_R && d > 0.001) {
            const f = ((MOUSE_R - d) / MOUSE_R) * 9 * dt;
            n.x += (dx / d) * f;
            n.y += (dy / d) * f;
          }
        }
      }

      // links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > LINK || Math.abs(dy) > LINK) continue;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            const alpha = (1 - d / LINK) * 0.17;
            ctx.strokeStyle = `rgba(56,225,255,${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // pointer links
        if (mouse.active) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (d < MOUSE_R) {
            const alpha = (1 - d / MOUSE_R) * 0.34;
            ctx.strokeStyle = `rgba(85,242,142,${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = n.c;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (reduced) return;

      // spawn pulses along existing short links
      if (now - lastPulse > 560 && pulses.length < 11 && nodes.length > 2) {
        lastPulse = now;
        const ai = Math.floor(Math.random() * nodes.length);
        const a = nodes[ai];
        let best = -1;
        let bestD = LINK;
        for (let j = 0; j < nodes.length; j++) {
          if (j === ai) continue;
          const d = Math.hypot(nodes[j].x - a.x, nodes[j].y - a.y);
          if (d < bestD && Math.random() > 0.4) {
            bestD = d;
            best = j;
          }
        }
        if (best >= 0) {
          pulses.push({
            a: ai,
            b: best,
            t: 0,
            speed: 0.9 + Math.random() * 0.7,
            color: pulseColors[Math.floor(Math.random() * pulseColors.length)],
          });
        }
      }

      // draw pulses
      pulses = pulses.filter((p) => p.t <= 1);
      for (const p of pulses) {
        p.t += p.speed * dt;
        const a = nodes[p.a];
        const b = nodes[p.b];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const fade = p.t > 0.85 ? Math.max(0, (1 - p.t) / 0.15) : 1;
        ctx.globalAlpha = 0.2 * fade;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.95 * fade;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      drawFrame(dt, now);
      if (running) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouse.active = x >= -40 && y >= -40 && x <= rect.width + 40 && y <= rect.height + 40;
      mouse.x = x;
      mouse.y = y;
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (inViewport) start();
    };

    init();
    if (reduced) {
      drawFrame(0, performance.now());
    } else {
      start();
    }

    const ro = new ResizeObserver(() => {
      init();
      if (reduced) drawFrame(0, performance.now());
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
        if (!inViewport) stop();
        else if (!document.hidden) start();
      },
      { threshold: 0.02 }
    );
    io.observe(wrap);

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}