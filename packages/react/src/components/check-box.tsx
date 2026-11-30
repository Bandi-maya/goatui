import * as React from "react";
import { cn } from "../lib/utils";

/** Presentational checkbox square used inside the pattern components. Not interactive. */
export function CheckBox({ on, mixed, size = 22, className }: { on: boolean; mixed?: boolean; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={cn(
        "grid shrink-0 place-items-center rounded-md border transition-colors duration-150",
        on || mixed ? "border-transparent bg-primary text-primary-foreground" : "border-input bg-card",
        className
      )}
    >
      {on && (
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 6.5l2.5 2.5 4.5-5.5" />
        </svg>
      )}
      {!on && mixed && <span className="h-0.5 w-2.5 rounded bg-primary-foreground" />}
    </span>
  );
}

export const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
