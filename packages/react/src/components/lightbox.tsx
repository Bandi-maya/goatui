"use client";

import * as React from "react";
import { ModalShell, useControllable } from "../lib/modal-core";
import { Chevron } from "../lib/use-dismiss";
import { cn } from "../lib/utils";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface LightboxProps {
  images: readonly LightboxImage[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Wrap from the last image to the first. */
  loop?: boolean;
  title?: string;
  /** Show zoom controls. Click the image or use + and - to zoom, 0 to reset. */
  zoomable?: boolean;
  /** Maximum zoom factor. */
  maxZoom?: number;
  className?: string;
}

/** A full-size image viewer in a modal. Left and Right keys, or the arrow buttons, change the image. */
function Lightbox({ images, open, defaultOpen, onOpenChange, index, defaultIndex = 0, onIndexChange, loop, title = "Image viewer", zoomable, maxZoom = 3, className }: LightboxProps) {
  const [zoom, setZoom] = React.useState(1);
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  const [inner, setInner] = React.useState(defaultIndex);
  const i = Math.min(index ?? inner, Math.max(images.length - 1, 0));
  const go = (n: number) => {
    const to = loop ? (n + images.length) % images.length : Math.min(Math.max(n, 0), images.length - 1);
    setZoom(1);
    if (index === undefined) setInner(to);
    onIndexChange?.(to);
  };
  const img = images[i];
  const canPrev = loop || i > 0;
  const canNext = loop || i < images.length - 1;
  const arrow = "absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-background/80 text-foreground shadow hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";
  return (
    <ModalShell open={isOpen} onOpenChange={set} title={title} hideTitle className={cn("max-w-3xl p-4", className)}>
      <div
        className="relative mt-2"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") (e.preventDefault(), canPrev && go(i - 1));
          if (e.key === "ArrowRight") (e.preventDefault(), canNext && go(i + 1));
          if (zoomable && (e.key === "+" || e.key === "=")) setZoom((z) => Math.min(maxZoom, +(z + 0.5).toFixed(1)));
          if (zoomable && (e.key === "-" || e.key === "_")) setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)));
          if (zoomable && e.key === "0") setZoom(1);
        }}
      >
        {img ? (
          <figure className="space-y-2">
            <div className="overflow-auto rounded-lg">
              <img src={img.src} alt={img.alt} data-zoom={zoom} onClick={zoomable ? () => setZoom((z) => (z >= maxZoom ? 1 : +(z + 1).toFixed(1))) : undefined} style={{ width: `${zoom * 100}%`, maxWidth: "none", cursor: zoomable ? (zoom > 1 ? "zoom-out" : "zoom-in") : undefined }} className="max-h-[70vh] object-contain" />
            </div>
            <figcaption className="flex justify-between text-sm text-muted-foreground">
              <span>{img.caption}</span>
              <span aria-live="polite" className="flex items-center gap-2">
                {zoomable && (
                  <span className="flex gap-1">
                    <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))} className="size-7 rounded-md border border-border disabled:opacity-40">-</button>
                    <button type="button" aria-label="Zoom in" disabled={zoom >= maxZoom} onClick={() => setZoom((z) => Math.min(maxZoom, +(z + 0.5).toFixed(1)))} className="size-7 rounded-md border border-border disabled:opacity-40">+</button>
                  </span>
                )}
                {i + 1} / {images.length}
              </span>
            </figcaption>
          </figure>
        ) : (
          <p className="py-10 text-center text-sm text-muted-foreground">No images</p>
        )}
        <button type="button" aria-label="Previous image" disabled={!canPrev} onClick={() => go(i - 1)} className={cn(arrow, "left-2")}>
          <Chevron dir="left" />
        </button>
        <button type="button" aria-label="Next image" disabled={!canNext} onClick={() => go(i + 1)} className={cn(arrow, "right-2")}>
          <Chevron dir="right" />
        </button>
      </div>
    </ModalShell>
  );
}
Lightbox.displayName = "Lightbox";

export { Lightbox };
