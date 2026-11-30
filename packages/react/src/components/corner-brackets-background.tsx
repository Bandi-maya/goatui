import * as React from "react";
import { cn } from "../lib/utils";

export interface CornerBracketsBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Bracket arm length in px. */
  length?: number;
  /** Inset from the edge in px. */
  inset?: number;
  /** Line thickness in px. */
  thickness?: number;
}

const corners = [
  "top-0 left-0 border-t border-l",
  "top-0 right-0 border-t border-r",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
];

/** Four viewfinder-style corner brackets. */
const CornerBracketsBackground = React.forwardRef<HTMLDivElement, CornerBracketsBackgroundProps>(
  ({ length = 24, inset = 12, thickness = 1, className, children, ...props }, ref) => (
    <div ref={ref} className={cn("relative isolate bg-background", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute -z-10" style={{ inset }}>
        {corners.map((c) => (
          <span key={c} data-bracket className={cn("absolute border-foreground/40", c)} style={{ width: length, height: length, borderWidth: 0, ...borders(c, thickness) }} />
        ))}
      </div>
      {children}
    </div>
  )
);
function borders(c: string, t: number): React.CSSProperties {
  const s: React.CSSProperties = {};
  if (c.includes("border-t")) s.borderTopWidth = t;
  if (c.includes("border-b")) s.borderBottomWidth = t;
  if (c.includes("border-l")) s.borderLeftWidth = t;
  if (c.includes("border-r")) s.borderRightWidth = t;
  return s;
}
CornerBracketsBackground.displayName = "CornerBracketsBackground";
export { CornerBracketsBackground };
