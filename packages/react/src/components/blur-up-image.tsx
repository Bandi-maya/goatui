"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface BlurUpImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Full image source. */
  src: string;
  /** Alt text. */
  alt: string;
  /** Tiny placeholder shown blurred until the full image loads. */
  placeholderSrc?: string;
  /** Aspect ratio class. */
  ratioClassName?: string;
}

/** A blurred placeholder holds the space and sharpens into the full image once it loads. */
const BlurUpImage = React.forwardRef<HTMLImageElement, BlurUpImageProps>(
  ({ src, alt, placeholderSrc, ratioClassName = "aspect-[4/3]", className, onLoad, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [loaded, setLoaded] = React.useState(false);
    return (
      <span className={cn("relative block overflow-hidden rounded-lg bg-muted", ratioClassName)}>
        {placeholderSrc ? (
          <img
            aria-hidden="true"
            src={placeholderSrc}
            alt=""
            className={cn(
              "absolute inset-0 h-full w-full object-cover",
              !reduce && "blur-lg scale-110 transition-opacity duration-500",
              loaded && "opacity-0"
            )}
          />
        ) : null}
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={(e) => {
            setLoaded(true);
            onLoad?.(e);
          }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover",
            !reduce && "transition-[opacity,filter] duration-500",
            loaded ? "opacity-100 blur-0" : placeholderSrc ? "opacity-0" : "opacity-100",
            !loaded && placeholderSrc && !reduce ? "blur-md" : undefined,
            className
          )}
          {...props}
        />
      </span>
    );
  }
);
BlurUpImage.displayName = "BlurUpImage";

export { BlurUpImage };
