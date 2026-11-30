"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SafeAreaSpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which edge's inset to pad for. */
  edge?: "top" | "bottom" | "left" | "right";
}

/** Safe area spacer: pads for the device notch / home indicator edge. */
const EDGE_PROPS = {
  top: "paddingTop",
  bottom: "paddingBottom",
  left: "paddingLeft",
  right: "paddingRight",
} as const;

export const SafeAreaSpacer = React.forwardRef<HTMLDivElement, SafeAreaSpacerProps>(function SafeAreaSpacer(
  { className, edge = "bottom", style, ...props }, ref
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-edge={edge}
      className={cn("shrink-0", className)}
      style={{ ...style, [EDGE_PROPS[edge]]: `env(safe-area-inset-${edge})` } as React.CSSProperties}
      {...props}
    />
  );
});
