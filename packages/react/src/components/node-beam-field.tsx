"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NodeBeamFieldProps extends React.HTMLAttributes<HTMLCanvasElement> {
  /** How many nodes drift in the field. */
  nodeCount?: number;
  /** Max distance in px for a beam to connect two nodes. */
  linkDistance?: number;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function seedRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A canvas of drifting nodes linked by beams, with a pulse travelling the links. Fills its parent (make it relative). */
const NodeBeamField = React.forwardRef<HTMLCanvasElement, NodeBeamFieldProps>(
  ({ nodeCount = 24, linkDistance = 120, className, ...props }, ref) => {
    const inner = React.useRef<HTMLCanvasElement | null>(null);

    React.useEffect(() => {
      const canvas = inner.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const reduce =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let raf = 0;
      let w = 0;
      let h = 0;
      const rand = seedRand(nodeCount * 7919 + 13);
      let nodes: Node[] = [];

      const resize = () => {
        const parent = canvas.parentElement;
        w = parent ? parent.clientWidth : 300;
        h = parent ? parent.clientHeight : 200;
        const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        nodes = Array.from({ length: nodeCount }, () => ({
          x: rand() * w,
          y: rand() * h,
          vx: (rand() - 0.5) * 0.35,
          vy: (rand() - 0.5) * 0.35,
        }));
      };

      const draw = (t: number) => {
        ctx.clearRect(0, 0, w, h);
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i];
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist > linkDistance) continue;
            const alpha = (1 - dist / linkDistance) * 0.35;
            ctx.strokeStyle = `hsla(199, 89%, 65%, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            // A bright pulse travels each link once per ~4s cycle.
            const phase = ((t / 4000 + (i * 31 + j * 17) * 0.013) % 1 + 1) % 1;
            const px = a.x + (b.x - a.x) * phase;
            const py = a.y + (b.y - a.y) * phase;
            ctx.fillStyle = "hsla(160, 84%, 55%, 0.8)";
            ctx.beginPath();
            ctx.arc(px, py, 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.fillStyle = "hsla(199, 89%, 70%, 0.9)";
        for (const n of nodes) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      const frame = (t: number) => {
        draw(t);
        raf = requestAnimationFrame(frame);
      };

      resize();
      if (reduce) {
        draw(0);
      } else {
        raf = requestAnimationFrame(frame);
      }
      window.addEventListener("resize", resize);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
      };
    }, [nodeCount, linkDistance]);

    return (
      <canvas
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0", className)}
        {...props}
      />
    );
  }
);
NodeBeamField.displayName = "NodeBeamField";

export { NodeBeamField };
