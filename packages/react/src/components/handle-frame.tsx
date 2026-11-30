"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FrameSize { width: number; height: number }
export interface HandleFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  size?: FrameSize;
  defaultSize?: FrameSize;
  onSizeChange?: (size: FrameSize) => void;
  minSize?: number;
  maxSize?: number;
  /** Content drawn inside the frame. */
  children?: React.ReactNode;
}

const spots = [["nw", "left-0 top-0", 1, 1, -1, -1], ["n", "left-1/2 top-0", 0, 1, 0, -1], ["ne", "left-full top-0", 1, 1, 1, -1], ["e", "left-full top-1/2", 1, 0, 1, 0], ["se", "left-full top-full", 1, 1, 1, 1], ["s", "left-1/2 top-full", 0, 1, 0, 1], ["sw", "left-0 top-full", 1, 1, -1, 1], ["w", "left-0 top-1/2", 1, 0, -1, 0]] as const;

/** A selected shape with eight drag handles. Drag any handle to resize, or focus the frame and press Shift with an arrow key to resize by 8 pixels. Size is clamped. */
const HandleFrame = React.forwardRef<HTMLDivElement, HandleFrameProps>(({ size, defaultSize = { width: 160, height: 100 }, onSizeChange, minSize = 40, maxSize = 400, children, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSize);
  const s = size ?? inner;
  const clamp = (n: number) => Math.min(Math.max(n, minSize), maxSize);
  const set = (n: FrameSize) => { const c = { width: clamp(n.width), height: clamp(n.height) }; if (size === undefined) setInner(c); onSizeChange?.(c); };
  const drag = React.useRef<{ x: number; y: number; w: number; h: number; dx: number; dy: number } | null>(null);
  const start = (e: React.PointerEvent, dx: number, dy: number) => { e.preventDefault(); (e.target as Element).setPointerCapture?.(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, w: s.width, h: s.height, dx, dy }; };
  const move = (e: React.PointerEvent) => { const d = drag.current; if (!d) return; set({ width: d.dx ? d.w + (e.clientX - d.x) * d.dx : d.w, height: d.dy ? d.h + (e.clientY - d.y) * d.dy : d.h }); };
  const key = (e: React.KeyboardEvent) => {
    if (!e.shiftKey) return;
    const m: Record<string, [number, number]> = { ArrowRight: [8, 0], ArrowLeft: [-8, 0], ArrowDown: [0, 8], ArrowUp: [0, -8] };
    const d = m[e.key]; if (d) { e.preventDefault(); set({ width: s.width + d[0], height: s.height + d[1] }); }
  };
  return (
    <div ref={ref} className={cn("inline-block max-w-full p-3", className)} {...props}>
      <div role="group" tabIndex={0} aria-label={"Shape, " + s.width + " by " + s.height + " pixels. Shift with arrow keys resizes."} onKeyDown={key} className="relative max-w-full rounded-lg border-2 border-sky-500 bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" style={{ width: s.width, height: s.height }}>
        <div className="flex h-full w-full items-center justify-center overflow-hidden text-xs tabular-nums text-muted-foreground">{children ?? s.width + " × " + s.height}</div>
        {spots.map(([id, pos, , , dx, dy]) => (
          <span key={id} data-handle={id} onPointerDown={(e) => start(e, dx, dy)} onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} aria-hidden className={cn("absolute inline-flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center", pos, id === "n" || id === "s" ? "cursor-ns-resize" : id === "e" || id === "w" ? "cursor-ew-resize" : id === "nw" || id === "se" ? "cursor-nwse-resize" : "cursor-nesw-resize")}><span className="h-3 w-3 rounded-full border-2 border-sky-500 bg-background" /></span>
        ))}
      </div>
    </div>
  );
});
HandleFrame.displayName = "HandleFrame";
export { HandleFrame };
