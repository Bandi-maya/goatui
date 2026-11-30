"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface AnimatedMeshBackgroundProps extends React.ComponentPropsWithoutRef<"div"> {
  title?: string;
  sub?: string;
  label?: string;
}

function token(el: HTMLElement, name: string, fallback: string) {
  const v = getComputedStyle(el).getPropertyValue(name).trim();
  return v || fallback;
}

/** Live mesh gradient on a small canvas: four light sources drift on slow paths. */
const AnimatedMeshBackground = React.forwardRef<HTMLDivElement, AnimatedMeshBackgroundProps>(
  ({ title = "Animated mesh", sub = "Four light sources drift on slow paths, blended live.", label = "Animated mesh gradient background", className, children, ...props }, ref) => {
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
    const rm = useReducedMotion();
    React.useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const W = 96;
      const H = 96;
      canvas.width = W;
      canvas.height = H;
      const primary = token(canvas, "--primary", "221 83% 53%");
      const blobs = [
        { h: primary, a: 0.42, r: 58, ax: 0.3, ay: 0.22, sx: 0.9, sy: 0.7, p: 0 },
        { h: "178 70% 45%", a: 0.34, r: 54, ax: 0.24, ay: 0.28, sx: 0.6, sy: 0.95, p: 2.1 },
        { h: "205 90% 60%", a: 0.32, r: 52, ax: 0.28, ay: 0.2, sx: 0.75, sy: 0.55, p: 4.2 },
        { h: "190 85% 55%", a: 0.3, r: 46, ax: 0.2, ay: 0.24, sx: 0.5, sy: 0.8, p: 5.6 },
      ];
      let raf = 0;
      let visible = true;
      const io = new IntersectionObserver((es) => {
        visible = es[0]?.isIntersecting ?? true;
      });
      io.observe(canvas);
      const draw = (t: number) => {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = `hsl(${token(canvas, "--background", "0 0% 100%")})`;
        ctx.fillRect(0, 0, W, H);
        for (const b of blobs) {
          const x = W * (0.5 + b.ax * Math.cos(t * b.sx + b.p));
          const y = H * (0.5 + b.ay * Math.sin(t * b.sy + b.p * 1.3));
          const g = ctx.createRadialGradient(x, y, 0, x, y, b.r);
          g.addColorStop(0, `hsl(${b.h} / ${b.a})`);
          g.addColorStop(1, `hsl(${b.h} / 0)`);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);
        }
      };
      draw(0.6);
      if (!rm) {
        const loop = (ms: number) => {
          if (visible) draw(ms / 1400 + 0.6);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      }
      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
      };
    }, [rm]);
    return (
      <div
        ref={ref}
        role="img"
        aria-label={label}
        className={cn(
          "relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-[10px] border border-border bg-background px-5 py-10 text-center",
          className
        )}
        {...props}
      >
        <canvas ref={canvasRef} className="absolute inset-0 z-[1] block h-full w-full" aria-hidden="true" />
        <div
          className="relative z-[2] rounded-xl px-4 py-2"
          style={{ background: "hsl(var(--background) / 0.88)" }}
        >
          {children ?? (
            <>
              <p className="m-0 text-[1.05rem] font-bold text-foreground">{title}</p>
              <p className="m-0 mt-1.5 max-w-[42ch] text-[0.82rem] text-muted-foreground">{sub}</p>
            </>
          )}
        </div>
      </div>
    );
  }
);
AnimatedMeshBackground.displayName = "AnimatedMeshBackground";

export { AnimatedMeshBackground };
