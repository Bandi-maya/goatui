"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FrameStyle {
  /** Style name on the radio chip. */
  name: string;
  /** Wrapper classes for the frame treatment, applied around the print. */
  wrapClassName: string;
}

export const DEFAULT_FRAME_STYLES: FrameStyle[] = [
  { name: "Thin black", wrapClassName: "border-[6px] border-foreground bg-card p-0" },
  { name: "Gallery white", wrapClassName: "border border-border bg-card p-4" },
  { name: "Warm mat", wrapClassName: "border border-border bg-accent p-6" },
];

export interface FramePickerGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** The print being framed. */
  src: string;
  /** Alt text for the print. */
  alt: string;
  /** Frame treatments; defaults to thin black / gallery white / warm mat. */
  frames?: readonly FrameStyle[];
  /** Header title, e.g. "Pick a frame". */
  title?: string;
  /** Header subtitle, e.g. "Alpine lake · 30 x 40 cm print". */
  subtitle?: string;
  /** Called when the frame changes. */
  onFrameChange?: (index: number) => void;
}

/** Pick a frame treatment for a print. */
const FramePickerGallery = React.forwardRef<HTMLElement, FramePickerGalleryProps>(
  ({ src, alt, frames = DEFAULT_FRAME_STYLES, title, subtitle, onFrameChange, className, ...props }, ref) => {
    const [frame, setFrame] = React.useState(0);
    const cur = frames[Math.min(frame, frames.length - 1)];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Frame picker gallery"}
        {...props}
      >
        {title || subtitle ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            {subtitle ? <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</p> : null}
          </div>
        ) : null}
        <figure className="mx-auto w-full max-w-sm">
          <div className={cn("overflow-hidden rounded-md shadow-sm transition-all", cur?.wrapClassName)}>
            <img src={src} alt={alt} loading="lazy" className="block aspect-[4/5] w-full object-cover" />
          </div>
        </figure>
        <div className="mt-3 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Frame style">
          {frames.map((f, i) => (
            <button
              key={f.name}
              type="button"
              role="radio"
              aria-checked={frame === i}
              onClick={() =>
                setFrame((a) => {
                  if (i !== a) onFrameChange?.(i);
                  return i;
                })
              }
              className={cn(
                "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                frame === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              {f.name}
            </button>
          ))}
        </div>
      </section>
    );
  }
);
FramePickerGallery.displayName = "FramePickerGallery";

export { FramePickerGallery };
