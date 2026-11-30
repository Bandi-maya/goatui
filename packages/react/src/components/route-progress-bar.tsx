"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RouteProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** True while a page or request is loading. The bar trickles toward 90%, then completes and fades when this turns false. */
  loading: boolean;
  /** Bar thickness in px. */
  thickness?: number;
  placement?: "fixed" | "absolute";
}

/** A top loading bar for navigation and data loads. It never reaches 100% until loading is done. */
const RouteProgressBar = React.forwardRef<HTMLDivElement, RouteProgressBarProps>(({ loading, thickness = 3, placement = "fixed", className, ...props }, ref) => {
  const [p, setP] = React.useState(0);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    if (loading) {
      setVisible(true);
      setP(8);
      const t = setInterval(() => setP((v) => (v >= 90 ? v : v + (90 - v) * 0.12 + 0.5)), 200);
      return () => clearInterval(t);
    }
    setP((v) => (v > 0 ? 100 : 0));
    const h = setTimeout(() => {
      setVisible(false);
      setP(0);
    }, 350);
    return () => clearTimeout(h);
  }, [loading]);
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label="Page loading"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(p)}
      aria-busy={loading || undefined}
      hidden={!visible}
      className={cn("inset-x-0 top-0 z-50 overflow-hidden", placement, className)}
      style={{ height: thickness }}
      {...props}
    >
      <div className="h-full origin-left bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${p}%` }} />
    </div>
  );
});
RouteProgressBar.displayName = "RouteProgressBar";
export { RouteProgressBar };
