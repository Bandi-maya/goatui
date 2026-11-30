"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GalleryImage { id: string; src: string; alt: string }
export interface ProductGalleryZoomProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  images: readonly GalleryImage[];
  index?: number;
  onIndexChange?: (index: number) => void;
  /** Zoom factor when zoomed in. */
  zoom?: number;
}

/** A product image with a thumbnail rail. A button toggles zoom, and while zoomed the image pans with the pointer. Arrow keys on the rail change the image. */
const ProductGalleryZoom = React.forwardRef<HTMLDivElement, ProductGalleryZoomProps>(({ images, index, onIndexChange, zoom = 2, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(0), [zoomed, setZoomed] = React.useState(false), [pos, setPos] = React.useState({ x: 50, y: 50 });
  const i = Math.min(Math.max(index ?? inner, 0), Math.max(images.length - 1, 0)), img = images[i];
  const go = (n: number) => { const t = (n + images.length) % images.length; setInner(t); setZoomed(false); onIndexChange?.(t); };
  if (!img) return <div ref={ref} className={className} {...props} />;
  const move = (e: React.PointerEvent<HTMLDivElement>) => { if (!zoomed) return; const r = e.currentTarget.getBoundingClientRect(); setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); };
  const key = (e: React.KeyboardEvent) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(i + 1); } if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(i - 1); } };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-col gap-3", className)} {...props}>
      <div className="relative aspect-square overflow-hidden rounded-md border border-border bg-muted" onPointerMove={move}>
        <img src={img.src} alt={img.alt} draggable={false} className="h-full w-full select-none object-cover transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none" style={{ transform: zoomed ? `scale(${zoom})` : "scale(1)", transformOrigin: `${pos.x}% ${pos.y}%` }} />
        <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((z) => !z)} className={cn("absolute bottom-2 right-2 min-h-10 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground active:scale-[0.96]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{zoomed ? "Zoom out" : "Zoom in"}</button>
        <span className="absolute left-2 top-2 rounded-md bg-card px-2 py-1 text-xs tabular-nums text-foreground" aria-label={`Image ${i + 1} of ${images.length}`}>{i + 1} / {images.length}</span>
      </div>
      <div role="group" aria-label="Product images" className="flex gap-2 overflow-x-auto p-1" onKeyDown={key}>
        {images.map((m, k) => (
          <button key={m.id} type="button" aria-label={`Show image ${k + 1}: ${m.alt}`} aria-current={k === i ? "true" : undefined} tabIndex={k === i ? 0 : -1} onClick={() => go(k)} className={cn("h-14 w-14 shrink-0 overflow-hidden rounded-md border-2 bg-muted", k === i ? "border-foreground" : "border-border opacity-80", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
            <img src={m.src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
});
ProductGalleryZoom.displayName = "ProductGalleryZoom";

export { ProductGalleryZoom };
