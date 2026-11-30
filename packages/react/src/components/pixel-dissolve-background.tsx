"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PixelDissolveBackgroundProps extends React.ComponentPropsWithoutRef<"div"> {
  title?: string;
  sub?: string;
  label?: string;
}

/** Checker pixel field that dissolves toward the edges with a radial mask. */
const PixelDissolveBackground = React.forwardRef<HTMLDivElement, PixelDissolveBackgroundProps>(
  ({ title = "Pixel dissolve", sub = "A pixel field that dissolves toward the edges.", label = "Pixel dissolve background", className, children, ...props }, ref) => (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={cn(
        "relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-[10px] border border-border bg-background px-5 py-10 text-center",
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(45deg, hsl(var(--foreground) / 0.1) 25%, transparent 25% 75%, hsl(var(--foreground) / 0.1) 75%), linear-gradient(45deg, hsl(var(--foreground) / 0.1) 25%, transparent 25% 75%, hsl(var(--foreground) / 0.1) 75%)",
          backgroundSize: "16px 16px",
          backgroundPosition: "0 0, 8px 8px",
          WebkitMaskImage: "radial-gradient(ellipse 72% 72% at 50% 46%, #000 28%, transparent 74%)",
          maskImage: "radial-gradient(ellipse 72% 72% at 50% 46%, #000 28%, transparent 74%)",
        }}
        aria-hidden="true"
      />
      <div className="relative z-[2]">
        {children ?? (
          <>
            <p className="m-0 text-[1.05rem] font-bold text-foreground">{title}</p>
            <p className="m-0 mt-1.5 max-w-[42ch] text-[0.82rem] text-muted-foreground">{sub}</p>
          </>
        )}
      </div>
    </div>
  )
);
PixelDissolveBackground.displayName = "PixelDissolveBackground";

export { PixelDissolveBackground };
