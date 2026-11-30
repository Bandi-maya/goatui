"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CanvasRulerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  orientation?: "horizontal" | "vertical";
  /** Visible length in canvas units. */
  length: number;
  /** Canvas unit at the start of the ruler. */
  offset?: number;
  /** Pixels per canvas unit. */
  zoom?: number;
  /** Distance between labelled ticks, in canvas units. */
  step?: number;
  /** Guide positions in canvas units. */
  guides?: readonly number[];
  /** Click on the ruler to add a guide at that canvas position. */
  onAddGuide?: (position: number) => void;
  /** Click a guide marker to remove it. */
  onRemoveGuide?: (position: number) => void;
}

/** Ruler with ticks and guide markers. Ticks are drawn in SVG; guides are buttons. Decorative ticks are hidden from assistive tech. */
const CanvasRuler = React.forwardRef<HTMLDivElement, CanvasRulerProps>(({ orientation = "horizontal", length, offset = 0, zoom = 1, step = 100, guides = [], onAddGuide, onRemoveGuide, className, ...props }, ref) => {
  const horizontal = orientation === "horizontal";
  const px = Math.max(0, length * zoom);
  const first = Math.ceil(offset / (step / 10)) * (step / 10);
  const ticks: { pos: number; major: boolean; unit: number }[] = [];
  for (let u = first; u <= offset + length && ticks.length < 2000; u += step / 10) {
    const rounded = Math.round(u * 1000) / 1000;
    ticks.push({ pos: (rounded - offset) * zoom, major: Math.abs(rounded % step) < 1e-6, unit: rounded });
  }
  const click = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onAddGuide || (e.target as HTMLElement).closest("button")) return;
    const b = e.currentTarget.getBoundingClientRect();
    const p = horizontal ? e.clientX - b.left : e.clientY - b.top;
    onAddGuide(Math.round((p / zoom + offset) * 100) / 100);
  };
  return (
    <div ref={ref} onClick={click} className={cn("relative overflow-hidden border-border bg-card text-muted-foreground", horizontal ? "h-6 border-b" : "w-6 border-r", onAddGuide && "cursor-copy", className)} style={horizontal ? { width: px } : { height: px }} {...props}>
      <svg aria-hidden width={horizontal ? px : 24} height={horizontal ? 24 : px} className="absolute left-0 top-0">
        {ticks.map((t) => horizontal ? (
          <g key={t.unit}>
            <line x1={t.pos} x2={t.pos} y1={t.major ? 8 : 16} y2={24} stroke="currentColor" strokeWidth="1" />
            {t.major && <text x={t.pos + 2} y={9} fontSize="9" fill="currentColor">{t.unit}</text>}
          </g>
        ) : (
          <g key={t.unit}>
            <line y1={t.pos} y2={t.pos} x1={t.major ? 8 : 16} x2={24} stroke="currentColor" strokeWidth="1" />
            {t.major && <text x={2} y={t.pos + 10} fontSize="9" fill="currentColor">{t.unit}</text>}
          </g>
        ))}
      </svg>
      {guides.filter((g) => g >= offset && g <= offset + length).map((g) => (
        <button key={g} type="button" aria-label={`Guide at ${g}${onRemoveGuide ? ", press to remove" : ""}`} onClick={() => onRemoveGuide?.(g)} style={horizontal ? { left: (g - offset) * zoom } : { top: (g - offset) * zoom }} className={cn("absolute cursor-pointer bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", horizontal ? "top-0 h-full w-1 -translate-x-1/2" : "left-0 h-1 w-full -translate-y-1/2")} />
      ))}
    </div>
  );
});
CanvasRuler.displayName = "CanvasRuler";

export { CanvasRuler };
