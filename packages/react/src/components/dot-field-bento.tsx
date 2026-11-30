"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoFlashIcon } from "./bento-shared";

function DotField() {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const cv = ref.current;
    const parent = cv?.parentElement;
    if (!cv || !parent) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      cv.width = parent.clientWidth * dpr;
      cv.height = parent.clientHeight * dpr;
    };
    resize();

    const draw = () => {
      const w = cv.width;
      const h = cv.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(parent).color;
      const gap = 24 * dpr;
      const R = 110 * dpr;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          let ox = 0;
          let oy = 0;
          let r = 1.4 * dpr;
          const dx = mouse.x * dpr - x;
          const dy = mouse.y * dpr - y;
          const d = Math.hypot(dx, dy);
          if (d < R) {
            const f = 1 - d / R;
            ox = (dx / (d || 1)) * f * 12 * dpr;
            oy = (dy / (d || 1)) * f * 12 * dpr;
            r = (1.4 + f * 1.6) * dpr;
          }
          ctx.globalAlpha = d < R ? 0.85 : 0.35;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    draw();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(parent);
    if (reduce) return () => ro.disconnect();
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      draw();
    };
    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      draw();
    };
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", leave);
    return () => {
      ro.disconnect();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [reduce]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

export interface DotFieldBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  fieldTitle?: string;
  fieldText?: string;
  featureTitle?: string;
  featureText?: string;
  featureIcon?: React.ReactNode;
  statValue?: string;
  statText?: string;
  calmTitle?: string;
  calmText?: string;
}

/** Dot-field bento: a canvas dot grid that bends toward the pointer, no React state per frame. */
const DotFieldBento = React.forwardRef<HTMLElement, DotFieldBentoProps>(
  (
    {
      fieldTitle = "A canvas that notices you",
      fieldText = "The field bends toward the pointer. No React state per frame.",
      featureTitle = "Zero re-renders",
      featureText = "Drawn straight to canvas on pointermove.",
      featureIcon = <BentoFlashIcon />,
      statValue = "1",
      statText = "canvas element, about 60 lines, no dependencies",
      calmTitle = "Calm by default",
      calmText = "Under prefers-reduced-motion the field holds a static grid - same layout, no chase.",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("w-full max-w-3xl", className)} aria-label="Dot field bento" {...props}>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        <div className={cn(BENTO_TILE, "relative col-span-2 row-span-2 min-h-52 overflow-hidden text-foreground sm:min-h-64")}>
          <DotField />
          <div className="pointer-events-none relative p-4 sm:p-5">
            <h3 className="text-sm font-bold text-foreground">{fieldTitle}</h3>
            <p className="mt-1 max-w-40 text-xs text-muted-foreground">{fieldText}</p>
          </div>
        </div>
        <div className={cn(BENTO_TILE, "p-4 sm:p-5")}>
          {featureIcon && <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">{featureIcon}</span>}
          <h3 className="mt-3 text-sm font-bold text-foreground">{featureTitle}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{featureText}</p>
        </div>
        <div className={cn(BENTO_TILE, "p-4 sm:p-5")}>
          <p className="text-2xl font-black tracking-tight text-foreground">{statValue}</p>
          <p className="mt-1 text-xs text-muted-foreground">{statText}</p>
        </div>
        <div className={cn(BENTO_TILE, "col-span-2 p-4 sm:col-span-2 sm:p-5")}>
          <h3 className="text-sm font-bold text-foreground">{calmTitle}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{calmText}</p>
        </div>
      </div>
    </section>
  )
);
DotFieldBento.displayName = "DotFieldBento";

export { DotFieldBento };
