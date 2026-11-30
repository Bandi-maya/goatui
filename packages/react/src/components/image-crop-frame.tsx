"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { moveRect, resizeRect, type CropRect } from "./creative-utils";

export interface ImageCropFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** The image or canvas to crop. The frame sits on top of it. */
  children: React.ReactNode;
  value?: CropRect;
  defaultValue?: CropRect;
  onValueChange?: (rect: CropRect) => void;
  /** Lock width / height. */
  ratio?: number;
  /** Smallest side in percent. */
  minSize?: number;
}

const DEFAULT: CropRect = { x: 10, y: 10, w: 80, h: 80 };

/**
 * Crop frame over any content. Drag the frame to move it, drag the corner handle to resize,
 * or focus the frame and use arrow keys to move (1%) and Shift + arrow keys to resize. Values are percent of the content.
 */
const ImageCropFrame = React.forwardRef<HTMLDivElement, ImageCropFrameProps>(({ children, value, defaultValue = DEFAULT, onValueChange, ratio, minSize = 5, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const rect = value ?? inner;
  const box = React.useRef<HTMLDivElement | null>(null);
  const set = (r: CropRect) => { if (value === undefined) setInner(r); onValueChange?.(r); };
  const cRatio = () => { const b = box.current?.getBoundingClientRect(); return b && b.height > 0 ? b.width / b.height : 1; };
  const drag = (mode: "move" | "resize") => (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const b = box.current?.getBoundingClientRect();
    if (!b || b.width === 0 || b.height === 0) return;
    const sx = e.clientX, sy = e.clientY, start = rect;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture?.(e.pointerId);
    const onMove = (m: PointerEvent) => {
      const dx = ((m.clientX - sx) / b.width) * 100, dy = ((m.clientY - sy) / b.height) * 100;
      set(mode === "move" ? moveRect(start, dx, dy) : resizeRect(start, dx, dy, { min: minSize, ratio, containerRatio: cRatio() }));
    };
    const onUp = () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const d: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const step = d[e.key];
    if (!step) return;
    e.preventDefault();
    set(e.shiftKey ? resizeRect(rect, step[0], step[1], { min: minSize, ratio, containerRatio: cRatio() }) : moveRect(rect, step[0], step[1]));
  };
  const r = (n: number) => Math.round(n);
  return (
    <div ref={ref} className={cn("relative inline-block select-none overflow-hidden", className)} {...props}>
      <div ref={box} className="relative">
        {children}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-background/60" style={{ clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${rect.x}% ${rect.y}%, ${rect.x}% ${rect.y + rect.h}%, ${rect.x + rect.w}% ${rect.y + rect.h}%, ${rect.x + rect.w}% ${rect.y}%, ${rect.x}% ${rect.y}%)` }} />
        <div
          role="group"
          tabIndex={0}
          aria-label={`Crop area, ${r(rect.w)} by ${r(rect.h)} percent`}
          aria-description="Arrow keys move the crop. Shift and arrow keys resize it."
          data-crop
          onPointerDown={drag("move")}
          onKeyDown={onKeyDown}
          className="absolute cursor-move touch-none border-2 border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{ left: `${rect.x}%`, top: `${rect.y}%`, width: `${rect.w}%`, height: `${rect.h}%` }}
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }, (_, i) => <span key={i} className="border border-primary/30" />)}
          </span>
          <span data-handle aria-hidden onPointerDown={drag("resize")} className="absolute -bottom-2 -right-2 size-5 cursor-nwse-resize touch-none rounded-full border-2 border-primary bg-background" />
        </div>
      </div>
    </div>
  );
});
ImageCropFrame.displayName = "ImageCropFrame";

export { ImageCropFrame };
