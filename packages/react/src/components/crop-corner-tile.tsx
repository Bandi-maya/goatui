"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface CropCornerTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  corner: Corner;
  /** Corner offset from the page corner as x and y, 0 to 100 px. */
  x?: number;
  y?: number;
  defaultX?: number;
  defaultY?: number;
  onMove?: (x: number, y: number) => void;
}

const NAME: Record<Corner, string> = { "top-left": "Top left", "top-right": "Top right", "bottom-left": "Bottom left", "bottom-right": "Bottom right" };

/** A magnified corner of a scan with one drag handle. It is a square window onto that corner: the page edge lines meet at the handle, and you move the handle with the arrow keys or by dragging. The x and y offsets are written beside it, so the position never depends on sight alone. */
const CropCornerTile = React.forwardRef<HTMLDivElement, CropCornerTileProps>(({ corner, x, y, defaultX = 20, defaultY = 20, onMove, className, ...props }, ref) => {
  const [p, setP] = React.useState({ x: defaultX, y: defaultY }), cx = x ?? p.x, cy = y ?? p.y, box = React.useRef<HTMLDivElement>(null);
  const mv = (nx: number, ny: number) => { const a = Math.max(0, Math.min(100, Math.round(nx))), b = Math.max(0, Math.min(100, Math.round(ny))); setP({ x: a, y: b }); onMove?.(a, b); };
  const right = corner.endsWith("right"), bottom = corner.startsWith("bottom");
  const fromPtr = (e: React.PointerEvent) => { const r = box.current!.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * 100, py = ((e.clientY - r.top) / r.height) * 100; mv(right ? 100 - px : px, bottom ? 100 - py : py); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs items-center gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <div ref={box} className="relative h-24 w-24 shrink-0 touch-none overflow-hidden rounded-sm border border-border bg-muted" onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); fromPtr(e); }} onPointerMove={(e) => { if (e.buttons === 1) fromPtr(e); }}>
        <div aria-hidden className="absolute border-foreground" style={{ [right ? "right" : "left"]: `${cx}%`, [bottom ? "bottom" : "top"]: `${cy}%`, width: "100%", height: "100%", borderTopWidth: bottom ? 0 : 2, borderBottomWidth: bottom ? 2 : 0, borderLeftWidth: right ? 0 : 2, borderRightWidth: right ? 2 : 0, borderStyle: "dashed" }} />
        <div role="slider" tabIndex={0} aria-label={`${NAME[corner]} corner`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={cx} aria-valuetext={`${cx} across, ${cy} down`} onKeyDown={(k) => { const d = k.shiftKey ? 5 : 1, sx = right ? -1 : 1, sy = bottom ? -1 : 1; if (k.key === "ArrowRight") mv(cx + d * sx, cy); else if (k.key === "ArrowLeft") mv(cx - d * sx, cy); else if (k.key === "ArrowDown") mv(cx, cy + d * sy); else if (k.key === "ArrowUp") mv(cx, cy - d * sy); else return; k.preventDefault(); }} className="absolute flex h-6 w-6 items-center justify-center rounded-md border-2 border-foreground bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" style={{ [right ? "right" : "left"]: `calc(${cx}% - 12px)`, [bottom ? "bottom" : "top"]: `calc(${cy}% - 12px)` }}><span aria-hidden className="h-2 w-2 rounded-sm bg-foreground" /></div>
      </div>
      <div><p className="text-sm font-semibold text-foreground">{NAME[corner]}</p><p className="text-xs tabular-nums text-muted-foreground">{cx} across, {cy} down</p><p className="text-xs text-muted-foreground">Arrow keys move it, Shift for bigger steps.</p></div>
    </div>
  );
});
CropCornerTile.displayName = "CropCornerTile";

export { CropCornerTile };
