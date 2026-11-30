"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WatermarkOverlayProps {
  /** Watermark text, for example "DRAFT". */
  text: string;
  /** Opacity from 0 to 1. Default 0.12. */
  opacity?: number;
  /** Rotation in degrees. Default -30. */
  angle?: number;
  /** Hides the watermark when false. Default true. */
  visible?: boolean;
  children: React.ReactNode;
  className?: string;
}

/** Repeating diagonal watermark over any content. It ignores pointer events, so the content underneath stays usable. */
function WatermarkOverlay({ text, opacity = 0.12, angle = -30, visible = true, children, className }: WatermarkOverlayProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <div className={cn("relative", className)}>
      {children}
      {visible && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-foreground print:block" style={{ opacity }}>
          <defs>
            <pattern id={`wm-${uid}`} width="220" height="140" patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
              <text x="10" y="80" fontSize="28" fontWeight="700" fill="currentColor" letterSpacing="4">{text}</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#wm-${uid})`} />
        </svg>
      )}
    </div>
  );
}

export { WatermarkOverlay };
