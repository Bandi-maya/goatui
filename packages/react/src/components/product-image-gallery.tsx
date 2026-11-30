"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface GalleryImage { id: string; src: string; alt: string }
export interface ProductImageGalleryProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  images: GalleryImage[];
  /** Controlled index of the main image. */
  index: number;
  onIndexChange: (index: number) => void;
  /** Hint under the main image. Pass null to hide. */
  zoomHint?: string | null;
}

/** Main image with a thumbnail rail, arrow key navigation and a zoom hint. */
export const ProductImageGallery = React.forwardRef<HTMLDivElement, ProductImageGalleryProps>(({ images, index, onIndexChange, zoomHint = "Hover or pinch to zoom", className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const cur = images[Math.min(Math.max(index, 0), images.length - 1)];
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d || images.length === 0) return;
    e.preventDefault();
    const j = (i + d + images.length) % images.length;
    onIndexChange(j);
    refs.current[j]?.focus();
  };
  if (!cur) return null;
  return (
    <div ref={ref} role="group" aria-label={label ?? "Product images"} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
        <img src={cur.src} alt={cur.alt} className="block h-full w-full object-cover" />
        <span className="absolute right-2 top-2 rounded-full bg-background/80 px-2 py-0.5 text-[11px] font-medium text-muted-foreground" aria-live="polite">{index + 1} / {images.length}</span>
      </div>
      {zoomHint && <p className="m-0 text-center text-[11px] text-muted-foreground">{zoomHint}</p>}
      <div role="radiogroup" aria-label="Choose image" className="flex gap-2 overflow-x-auto p-0.5">
        {images.map((im, i) => {
          const on = i === index;
          return <button key={im.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} aria-label={im.alt} tabIndex={on ? 0 : -1} onClick={() => onIndexChange(i)} onKeyDown={(e) => onKey(e, i)} className={cn("box-border h-14 w-14 shrink-0 appearance-none overflow-hidden rounded-lg border-2 bg-muted p-0 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary" : "border-transparent opacity-80 hover:opacity-100")}><img src={im.src} alt="" className="block h-full w-full object-cover" /></button>;
        })}
      </div>
    </div>
  );
});
ProductImageGallery.displayName = "ProductImageGallery";
