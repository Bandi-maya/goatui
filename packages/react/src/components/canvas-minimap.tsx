"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MinimapItem { id: string; x: number; y: number; width: number; height: number }
export interface MinimapViewport { x: number; y: number; width: number; height: number }
export interface CanvasMinimapProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Size of the whole board. */
  world: { width: number; height: number };
  items?: MinimapItem[];
  viewport: MinimapViewport;
  /** Called with the new top left corner of the viewport. */
  onViewportChange?: (pos: { x: number; y: number }) => void;
  /** Width of the minimap in pixels. Height follows the board's shape. */
  mapWidth?: number;
}

/** A small map of the whole board. The framed rectangle is what is on screen. Press or drag to center it somewhere else, or focus the map and use arrow keys to pan by a tenth of the board. */
const CanvasMinimap = React.forwardRef<HTMLDivElement, CanvasMinimapProps>(({ world, items = [], viewport, onViewportChange, mapWidth = 180, className, ...props }, ref) => {
  const k = mapWidth / world.width;
  const h = world.height * k;
  const box = React.useRef<HTMLDivElement>(null);
  const down = React.useRef(false);
  const clampPos = (x: number, y: number) => ({ x: Math.min(Math.max(x, 0), Math.max(world.width - viewport.width, 0)), y: Math.min(Math.max(y, 0), Math.max(world.height - viewport.height, 0)) });
  const centerAt = (clientX: number, clientY: number) => { const r = box.current!.getBoundingClientRect(); const sc = r.width ? r.width / mapWidth : 1; onViewportChange?.(clampPos((clientX - r.left) / sc / k - viewport.width / 2, (clientY - r.top) / sc / k - viewport.height / 2)); };
  const key = (e: React.KeyboardEvent) => {
    const dx = world.width / 10, dy = world.height / 10;
    const m: Record<string, [number, number]> = { ArrowLeft: [-dx, 0], ArrowRight: [dx, 0], ArrowUp: [0, -dy], ArrowDown: [0, dy] };
    const d = m[e.key]; if (d) { e.preventDefault(); onViewportChange?.(clampPos(viewport.x + d[0], viewport.y + d[1])); }
  };
  return (
    <div ref={ref} className={cn("inline-block max-w-full", className)} {...props}>
      <div ref={box} role="group" tabIndex={0} aria-label={"Minimap. Viewing " + Math.round(viewport.x) + ", " + Math.round(viewport.y) + ". Arrow keys pan."} onKeyDown={key}
        onPointerDown={(e) => { down.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); centerAt(e.clientX, e.clientY); }} onPointerMove={(e) => { if (down.current) centerAt(e.clientX, e.clientY); }} onPointerUp={() => { down.current = false; }} onPointerCancel={() => { down.current = false; }}
        className="relative cursor-pointer touch-none overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" style={{ width: mapWidth, height: h, maxWidth: "100%" }}>
        <div aria-hidden className="absolute left-0 top-0 origin-top-left" style={{ width: mapWidth, height: h }}>
          {items.map((it) => <span key={it.id} className="absolute rounded-sm bg-muted-foreground/40" style={{ left: it.x * k, top: it.y * k, width: Math.max(it.width * k, 2), height: Math.max(it.height * k, 2) }} />)}
          <span data-viewport className="absolute rounded-md border-2 border-sky-500 bg-sky-500/15" style={{ left: viewport.x * k, top: viewport.y * k, width: viewport.width * k, height: viewport.height * k }} />
        </div>
      </div>
    </div>
  );
});
CanvasMinimap.displayName = "CanvasMinimap";
export { CanvasMinimap };
