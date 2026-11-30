"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ZoomCaptionImageProps extends React.HTMLAttributes<HTMLElement> {
  /** Image source. */
  src: string;
  /** Alt text. */
  alt: string;
  /** Caption that slides up on hover or focus. */
  caption: string;
  /** Optional sub-line under the caption. */
  subline?: string;
  /** Zoom scale while hovered. */
  zoom?: number;
  /** Aspect ratio class. */
  ratioClassName?: string;
}

/** The image gently zooms while a caption slides up from the bottom on hover or focus. */
const ZoomCaptionImage = React.forwardRef<HTMLElement, ZoomCaptionImageProps>(
  ({ src, alt, caption, subline, zoom = 1.08, ratioClassName = "aspect-[4/3]", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState(false);
    const on = active && !reduce;
    return (
      <figure
        ref={ref}
        tabIndex={0}
        className={cn("group relative overflow-hidden rounded-lg outline-none", ratioClassName, className)}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        {...props}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
          style={{ transform: on ? `scale(${zoom})` : "scale(1)" }}
        />
        <figcaption
          className="absolute inset-x-0 bottom-0 translate-y-full bg-background/90 px-4 py-3 transition-transform duration-300 ease-out data-[show=true]:translate-y-0"
          data-show={active}
        >
          <span className="block text-sm font-medium text-foreground">{caption}</span>
          {subline ? <span className="block text-xs text-muted-foreground">{subline}</span> : null}
        </figcaption>
      </figure>
    );
  }
);
ZoomCaptionImage.displayName = "ZoomCaptionImage";

export { ZoomCaptionImage };
