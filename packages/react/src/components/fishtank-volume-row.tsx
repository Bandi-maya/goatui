"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankVolumeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tank length in centimetres. */
  lengthCm: number;
  /** Tank width in centimetres. */
  widthCm: number;
  /** Water height in centimetres. */
  heightCm: number;
}

const num = (n: number) => Number(n.toFixed(2));

/** A tank volume row. A box drawn in proportion to the length and the height and a line in words (80 x 35 x 40 cm, 112 L). The litres are the length times the width times the height over a thousand. Sizes are props from the desk, nothing is advised. */
const FishtankVolumeRow = React.forwardRef<HTMLDivElement, FishtankVolumeRowProps>(({ lengthCm, widthCm, heightCm, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="w-32 rounded-md border-2 border-foreground bg-muted" style={{ aspectRatio: `${lengthCm} / ${heightCm}` }} />
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${lengthCm} x ${widthCm} x ${heightCm} cm, ${num((lengthCm * widthCm * heightCm) / 1000)} L`}</p>
  </div>
));
FishtankVolumeRow.displayName = "FishtankVolumeRow";

export { FishtankVolumeRow };
