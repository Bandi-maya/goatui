"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassStage, RECIPES, sdfRRx, useSpringRect, useSpringRects, type StageCtx, type SpringRect } from "../glass/engine";

/* Internal building block for the Glass* family: a rounded glass lens that fills its box and
   sizes to its content. The lens is canvas decoration (aria-hidden); content stays real DOM.
   Not exported from the package root. */

export type GlassMaterial = "cap" | "capPair" | "capSel" | "strip";

export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lens corner radius in px. Use a large value for a pill. Default 20. */
  radius?: number;
  material?: GlassMaterial;
  /** Paints extra lenses (such as a sliding selection) after the main one. */
  extraDraw?: (ctx: StageCtx) => void;
  as?: "div" | "nav" | "section" | "article" | "fieldset";
}

export const GlassSurface = React.forwardRef<HTMLDivElement, GlassSurfaceProps>(
  ({ radius = 20, material = "cap", extraDraw, as = "div", className, children, style, ...props }, ref) => {
    const draw = React.useCallback(
      (ctx: StageCtx) => {
        const { W, H, glass4 } = ctx;
        const hw = W / 2 - 1, hh = H / 2 - 1;
        glass4({ sdf: sdfRRx(W / 2, H / 2, hw, hh, Math.min(radius, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES[material] });
        extraDraw?.(ctx);
      },
      [radius, material, extraDraw]
    );
    const Tag = as as React.ElementType;
    return (
      <Tag ref={ref} className={cn("relative isolate text-white", className)} style={{ borderRadius: radius, ...style }} {...props}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: radius }} />
        </div>
        <div className="relative z-10">{children}</div>
      </Tag>
    );
  }
);
GlassSurface.displayName = "GlassSurface";

/** Measures the active element inside a container so a lens can slide to it. */
export function useActiveRect(containerRef: React.RefObject<HTMLElement | null>, selector: string, dep: unknown) {
  const [rect, setRect] = React.useState<SpringRect>({ left: 0, top: 0, width: 0, height: 0 });
  const measure = React.useCallback(() => {
    const box = containerRef.current;
    const el = box?.querySelector<HTMLElement>(selector);
    if (!el || !box) return;
    const er = el.getBoundingClientRect(), br = box.getBoundingClientRect();
    setRect((p) => (p.left === er.left - br.left && p.top === er.top - br.top && p.width === er.width && p.height === er.height ? p : { left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height }));
  }, [containerRef, selector]);
  React.useLayoutEffect(measure, [measure, dep]);
  React.useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  return useSpringRect(rect);
}

/** Like useActiveRect but for every element matching the selector (multi select). */
export function useActiveRects(containerRef: React.RefObject<HTMLElement | null>, selector: string, dep: unknown) {
  const [rects, setRects] = React.useState<SpringRect[]>([]);
  const measure = React.useCallback(() => {
    const box = containerRef.current;
    if (!box) return;
    const br = box.getBoundingClientRect();
    setRects(Array.from(box.querySelectorAll<HTMLElement>(selector)).map((el, i) => {
      const er = el.getBoundingClientRect();
      return { left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height, id: el.dataset.lens ?? String(i) };
    }));
  }, [containerRef, selector]);
  React.useLayoutEffect(measure, [measure, dep]);
  React.useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  return useSpringRects(rects);
}

/** Draws selection lenses for every spring rect. */
export function selectionLenses(rs: SpringRect[]) {
  return ({ glass4 }: StageCtx) => {
    for (const r of rs) {
      if (r.width < 2) continue;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, hw = r.width / 2, hh = r.height / 2;
      glass4({ sdf: sdfRRx(cx, cy, hw, hh, hh), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.capSel });
    }
  };
}

/** Draws a sliding selection lens at the spring rect. Pass the result of useActiveRect. */
export function selectionLens(ind: SpringRect) {
  return ({ glass4 }: StageCtx) => {
    if (ind.width <= 0) return;
    const cx = ind.left + ind.width / 2, cy = ind.top + ind.height / 2, hw = ind.width / 2, hh = ind.height / 2;
    glass4({ sdf: sdfRRx(cx, cy, hw, hh, hh), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.capSel });
  };
}

export const glassFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80";
export const glassInk = "text-white";
export const glassDim = "text-white/65";
