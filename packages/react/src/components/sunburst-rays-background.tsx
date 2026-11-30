"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SunburstRaysBackgroundProps extends React.ComponentPropsWithoutRef<"div"> {
  title?: string;
  sub?: string;
  label?: string;
}

/** Soft rays fanning out from the top edge, tinted by theme tokens. */
const SunburstRaysBackground = React.forwardRef<HTMLDivElement, SunburstRaysBackgroundProps>(
  ({ title = "Sunburst rays", sub = "Soft rays fan out from the top edge, tinted by your tokens.", label = "Sunburst rays background", className, children, ...props }, ref) => (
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
          background: "hsl(var(--foreground) / 0.075)",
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
SunburstRaysBackground.displayName = "SunburstRaysBackground";

export { SunburstRaysBackground };
