"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ImageZoomLensProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  src: string;
  alt: string;
  /** Magnification factor. */
  zoom?: number;
  /** Lens diameter in px. */
  lensSize?: number;
}

/** A magnifier lens follows the pointer across the image. Touch drags move the lens as well. */
const ImageZoomLens = React.forwardRef<HTMLDivElement, ImageZoomLensProps>(
  ({ src, alt, zoom = 2, lensSize = 140, className, onPointerMove, onPointerLeave, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement | null>(null);
    const imgRef = React.useRef<HTMLImageElement | null>(null);
    const [lens, setLens] = React.useState<{ x: number; y: number } | null>(null);
    const [size, setSize] = React.useState({ w: 0, h: 0 });

    const measure = () => {
      const img = imgRef.current;
      if (img) setSize({ w: img.clientWidth, h: img.clientHeight });
    };

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      const el = inner.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      measure();
      setLens({
        x: Math.min(Math.max(e.clientX - r.left, 0), r.width),
        y: Math.min(Math.max(e.clientY - r.top, 0), r.height),
      });
    };
    const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      setLens(null);
    };

    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative inline-block overflow-hidden rounded-xl border border-border", className)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        {...props}
      >
        <img ref={imgRef} src={src} alt={alt} className="block max-w-full" onLoad={measure} />
        {lens ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border-2 border-card shadow-lg"
            style={{
              width: lensSize,
              height: lensSize,
              left: lens.x - lensSize / 2,
              top: lens.y - lensSize / 2,
              backgroundImage: `url(${src})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${size.w * zoom}px ${size.h * zoom}px`,
              backgroundPosition: `-${lens.x * zoom - lensSize / 2}px -${lens.y * zoom - lensSize / 2}px`,
            }}
          />
        ) : null}
      </div>
    );
  }
);
ImageZoomLens.displayName = "ImageZoomLens";

export { ImageZoomLens };
