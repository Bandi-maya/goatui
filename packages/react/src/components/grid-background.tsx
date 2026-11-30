import * as React from "react";
import { cn } from "../lib/utils";

export interface GridBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Cell size in px. */
  size?: number;
  /** "lines" draws a grid, "dots" draws a dot field, "plus" draws crosses. */
  pattern?: "lines" | "dots" | "plus";
  /** Fade the pattern out toward the edges. */
  fade?: boolean;
}

const LINE = "hsl(var(--goat-foreground) / 0.12)";
const STRONG = "hsl(var(--goat-foreground) / 0.3)";

/** One tile with a small cross in the middle, used as a mask so the colour still comes from the token. */
const plusMask = (size: number) => {
  const m = size / 2;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><path d='M${m - 4.5} ${m}H${m + 4.5}M${m} ${m - 4.5}V${m + 4.5}' stroke='black' stroke-width='1'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

/** Static grid, dot or plus-sign field behind content. */
const GridBackground = React.forwardRef<HTMLDivElement, GridBackgroundProps>(
  ({ size = 32, pattern = "lines", fade = true, className, children, ...props }, ref) => {
    const mask = fade ? "radial-gradient(ellipse at center, black 40%, transparent 85%)" : undefined;
    let layerStyle: React.CSSProperties;
    if (pattern === "plus") {
      const tile = plusMask(size);
      layerStyle = { backgroundColor: STRONG, maskImage: tile, WebkitMaskImage: tile, maskSize: `${size}px ${size}px`, WebkitMaskSize: `${size}px ${size}px` };
    } else if (pattern === "dots") {
      layerStyle = { backgroundImage: `radial-gradient(${STRONG} 1.5px, transparent 1.6px)`, backgroundSize: `${size}px ${size}px` };
    } else {
      layerStyle = { backgroundImage: `linear-gradient(to right, ${LINE} 1px, transparent 1px), linear-gradient(to bottom, ${LINE} 1px, transparent 1px)`, backgroundSize: `${size}px ${size}px` };
    }
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <div aria-hidden data-grid-layer className="pointer-events-none absolute inset-0 -z-10" style={{ ...layerStyle, ...(pattern === "plus" ? {} : { maskImage: mask, WebkitMaskImage: mask }) }} />
        {pattern === "plus" && fade ? (
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at center, transparent 40%, hsl(var(--goat-background)) 85%)" }} />
        ) : null}
        {children}
      </div>
    );
  }
);
GridBackground.displayName = "GridBackground";
export { GridBackground };
