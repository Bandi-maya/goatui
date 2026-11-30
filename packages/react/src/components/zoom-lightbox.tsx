"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/utils";
import { OvX, OvZoomIn, OvZoomOut } from "./overlays-shared";

export interface ZoomLightboxProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  src?: string;
  alt?: string;
  caption?: string;
  minZoom?: number;
  maxZoom?: number;
  className?: string;
}

const ZoomLightbox = React.forwardRef<HTMLDivElement, ZoomLightboxProps>(
  (
    { open, defaultOpen = false, onOpenChange, src, alt = "Preview image", caption, minZoom = 1, maxZoom = 4, className },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const [zoom, setZoom] = React.useState(1);

    const setOpen = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
      if (!v) setZoom(1);
    };
    const clampZoom = (z: number) => Math.max(minZoom, Math.min(maxZoom, Math.round(z * 100) / 100));

    React.useEffect(() => {
      if (!isOpen) return;
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, open]);

    if (typeof document === "undefined" || !isOpen) return null;

    return createPortal(
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={alt}
        className="fixed inset-0 z-50 flex flex-col bg-black/90"
      >
        <div className="flex items-center justify-between px-4 py-2">
          <span className="text-xs text-white/70" data-testid="zoom-level">
            {Math.round(zoom * 100)}%
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoom <= minZoom}
              onClick={() => setZoom((z) => clampZoom(z - 0.5))}
              className="rounded-md p-1.5 text-white/80 hover:bg-white/10 disabled:opacity-40"
            >
              <OvZoomOut />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoom >= maxZoom}
              onClick={() => setZoom((z) => clampZoom(z + 0.5))}
              className="rounded-md p-1.5 text-white/80 hover:bg-white/10 disabled:opacity-40"
            >
              <OvZoomIn />
            </button>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="rounded-md p-1.5 text-white/80 hover:bg-white/10"
            >
              <OvX />
            </button>
          </div>
        </div>
        <div
          className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-4"
          onWheel={(e) => setZoom((z) => clampZoom(z + (e.deltaY < 0 ? 0.25 : -0.25)))}
        >
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              className={cn("max-h-full max-w-full select-none transition-transform", className)}
              style={{ transform: `scale(${zoom})` }}
            />
          ) : (
            <div className="rounded-lg border border-white/20 bg-white/5 px-6 py-10 text-sm text-white/60">
              No image provided
            </div>
          )}
        </div>
        {caption ? <p className="px-4 pb-3 text-center text-xs text-white/60">{caption}</p> : null}
      </div>,
      document.body,
    );
  },
);
ZoomLightbox.displayName = "ZoomLightbox";
export { ZoomLightbox };
