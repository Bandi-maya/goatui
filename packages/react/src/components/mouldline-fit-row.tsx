"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineFitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Artwork width in centimetres. */
  artW: number;
  /** Artwork height in centimetres. */
  artH: number;
  /** Mat border on each side in centimetres. */
  matCm: number;
  /** Visible face width of the moulding in centimetres. */
  faceCm: number;
}

const num = (n: number) => Number(n.toFixed(2));

/** An outer size row. Nested boxes drawn in proportion for the frame, the mat and the artwork, and a line in words (Art 30 x 40 cm, mat 5 cm, frame 3 cm, outer size 46 x 56 cm). The outer size is the art plus the mat and the face on each side. Sizes are props from the counter, nothing is cut. */
const MouldlineFitRow = React.forwardRef<HTMLDivElement, MouldlineFitRowProps>(({ artW, artH, matCm, faceCm, className, ...props }, ref) => {
  const o = matCm + faceCm;
  const W = num(artW + 2 * o);
  const H = num(artH + 2 * o);
  const px = (v: number, t: number) => `${(v / t) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative w-32 rounded-md border-2 border-foreground bg-foreground" style={{ aspectRatio: `${W} / ${H}` }}>
        <span className="absolute border-2 border-foreground bg-card" style={{ left: px(faceCm, W), right: px(faceCm, W), top: px(faceCm, H), bottom: px(faceCm, H) }} />
        <span className="absolute border-2 border-dashed border-foreground bg-muted" style={{ left: px(o, W), right: px(o, W), top: px(o, H), bottom: px(o, H) }} />
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Art ${artW} x ${artH} cm, mat ${matCm} cm, frame ${faceCm} cm, outer size ${W} x ${H} cm`}</p>
    </div>
  );
});
MouldlineFitRow.displayName = "MouldlineFitRow";

export { MouldlineFitRow };
