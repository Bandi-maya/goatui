"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Backdrop, focusRing, useControllable, useDialogBehavior } from "../lib/overlay-utils";

export interface ImageZoomModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  src: string;
  alt: string;
  thumbSrc?: string;
  /** Zoom factor when zoomed in. */
  zoomScale?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A thumbnail that opens a modal. Click the image to zoom, move the pointer to pan. */
const ImageZoomModal = React.forwardRef<HTMLDivElement, ImageZoomModalProps>(({ src, alt, thumbSrc, zoomScale = 2, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const [zoom, setZoom] = React.useState(false);
  const [origin, setOrigin] = React.useState("50% 50%");
  const close = () => { setZoom(false); setOpen(false); };
  const dlg = useDialogBehavior(isOpen, close);
  return (
    <div ref={ref} className={cn("relative inline-block", className)} {...props}>
      <button type="button" aria-label={`Enlarge image: ${alt}`} onClick={() => setOpen(true)} className={cn("overflow-hidden rounded-lg border border-border", focusRing)}>
        <img src={thumbSrc ?? src} alt="" className="h-24 w-36 object-cover" />
      </button>
      {isOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center">
          <Backdrop onClick={close} className="fixed" />
          <div ref={dlg} role="dialog" aria-modal="true" aria-label={alt} tabIndex={-1} className="relative z-30 animate-in fade-in zoom-in-95 duration-200 motion-reduce:animate-none">
            <div
              className="overflow-hidden rounded-xl shadow-2xl"
              onPointerMove={(e) => {
                if (!zoom) return;
                const r = e.currentTarget.getBoundingClientRect();
                setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
              }}
            >
              <button type="button" data-autofocus aria-pressed={zoom} aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)} className={cn("block", zoom ? "cursor-zoom-out" : "cursor-zoom-in", focusRing)}>
                <img src={src} alt={alt} style={{ transform: zoom ? `scale(${zoomScale})` : "scale(1)", transformOrigin: origin }} className="block h-[320px] w-[480px] max-w-[90vw] object-cover transition-transform duration-200 motion-reduce:transition-none" />
              </button>
            </div>
            <button type="button" aria-label="Close" onClick={close} className={cn("absolute -right-3 -top-3 grid size-11 place-items-center rounded-full bg-card text-card-foreground shadow", focusRing)}>✕</button>
          </div>
        </div>
      ) : null}
    </div>
  );
});
ImageZoomModal.displayName = "ImageZoomModal";

export { ImageZoomModal };
