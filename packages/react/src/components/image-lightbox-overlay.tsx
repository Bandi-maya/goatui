"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Backdrop, focusRing, useControllable, useDialogBehavior } from "../lib/overlay-utils";

export interface LightboxImage {
  src: string;
  alt: string;
  thumbSrc?: string;
}

export interface ImageLightboxOverlayProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  images: readonly LightboxImage[];
  /** Open image index, or null when closed. */
  index?: number | null;
  defaultIndex?: number | null;
  onIndexChange?: (index: number | null) => void;
}

/** A thumbnail strip that opens a lightbox with previous, next and zoom. */
const ImageLightboxOverlay = React.forwardRef<HTMLDivElement, ImageLightboxOverlayProps>(({ images, index, defaultIndex = null, onIndexChange, className, ...props }, ref) => {
  const [idx, setIdx] = useControllable<number | null>(index, defaultIndex, onIndexChange);
  const [zoom, setZoom] = React.useState(false);
  const open = idx !== null && images.length > 0;
  const close = () => setIdx(null);
  const go = (d: number) => {
    if (idx === null) return;
    setZoom(false);
    setIdx((idx + d + images.length) % images.length);
  };
  const dlg = useDialogBehavior(open, close);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };
  const cur = open ? images[idx as number] : null;
  const round = "grid size-11 place-items-center rounded-full bg-card text-card-foreground shadow transition-transform active:scale-90";
  return (
    <div ref={ref} className={cn("relative", className)} {...props}>
      <div className="flex gap-2">
        {images.map((im, i) => (
          <button key={im.src} type="button" aria-label={`Open image ${i + 1}: ${im.alt}`} onClick={() => { setZoom(false); setIdx(i); }} className={cn("h-16 w-20 overflow-hidden rounded-lg border border-border transition-transform hover:scale-105 active:scale-95", focusRing)}>
            <img src={im.thumbSrc ?? im.src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
      {cur ? (
        <div className="fixed inset-0 z-50 grid place-items-center">
          <Backdrop onClick={close} className="fixed" />
          <div ref={dlg} role="dialog" aria-modal="true" aria-label="Image viewer" tabIndex={-1} onKeyDown={onKey} className="relative z-30 flex flex-col items-center gap-3 animate-in fade-in zoom-in-95 duration-200 motion-reduce:animate-none">
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous image" onClick={() => go(-1)} className={cn(round, focusRing)}>‹</button>
              <button type="button" aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom} onClick={() => setZoom(!zoom)} className={cn("overflow-hidden rounded-xl shadow-2xl", focusRing)}>
                <img src={cur.src} alt={cur.alt} className={cn("object-cover transition-[width,height] duration-300", zoom ? "h-[360px] w-[520px]" : "h-[240px] w-[340px]")} />
              </button>
              <button type="button" aria-label="Next image" onClick={() => go(1)} className={cn(round, focusRing)}>›</button>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-card px-3 py-1 text-xs font-medium text-card-foreground">
              <span aria-live="polite">{(idx as number) + 1} / {images.length}</span>
              <button type="button" aria-label="Close" onClick={close} className={cn("grid size-11 place-items-center rounded-full -my-3 text-muted-foreground hover:text-foreground", focusRing)}>✕</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
});
ImageLightboxOverlay.displayName = "ImageLightboxOverlay";

export { ImageLightboxOverlay };
