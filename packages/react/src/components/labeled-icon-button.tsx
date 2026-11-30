"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LabeledIconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children"> {
  /** The name. Used as the accessible name and shown in the tooltip. Required. */
  label: string;
  icon: React.ReactNode;
  /** Where the tooltip sits. Default "top". */
  side?: "top" | "bottom";
  /** Pressed state for toggles (adds aria-pressed). */
  pressed?: boolean;
  /** Delay before the tooltip shows on hover, ms. Focus shows it at once. Default 400. */
  delay?: number;
}

/** Icon-only button with a name for screen readers and a matching tooltip for everyone else. 44px target. The tooltip shows on hover and on keyboard focus, stays while the pointer is over it, and Escape closes it (WCAG 1.4.13). The label is the accessible name, so the tooltip itself is hidden from assistive tech to avoid reading it twice. */
export const LabeledIconButton = React.forwardRef<HTMLButtonElement, LabeledIconButtonProps>(({ label, icon, side = "top", pressed, delay = 400, className, onMouseEnter, onMouseLeave, onFocus, onBlur, onKeyDown, ...props }, ref) => {
  const [show, setShow] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [dismissed, setDismissed] = React.useState(false);
  const open = () => { clearTimeout(timer.current); setShow(true); };
  const close = () => { clearTimeout(timer.current); setShow(false); setDismissed(false); };
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <span className="relative inline-flex" onMouseLeave={close}>
      <button
        ref={ref} type="button" aria-label={label} aria-pressed={pressed}
        onMouseEnter={(e) => { onMouseEnter?.(e); clearTimeout(timer.current); timer.current = setTimeout(() => setShow(true), delay); }}
        onMouseLeave={(e) => { onMouseLeave?.(e); }}
        onFocus={(e) => { onFocus?.(e); if (e.currentTarget.matches(":focus-visible")) open(); }}
        onBlur={(e) => { onBlur?.(e); close(); }}
        onKeyDown={(e) => { onKeyDown?.(e); if (e.key === "Escape" && show) { setDismissed(true); setShow(false); } }}
        className={cn("inline-flex size-11 items-center justify-center rounded-lg text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50 aria-pressed:bg-muted", className)}
        {...props}
      >
        <span aria-hidden className="flex">{icon}</span>
      </button>
      {show && !dismissed && (
        <span aria-hidden data-tooltip className={cn("pointer-events-auto absolute left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background shadow-md", side === "top" ? "bottom-full mb-1" : "top-full mt-1")}>{label}</span>
      )}
    </span>
  );
});
LabeledIconButton.displayName = "LabeledIconButton";
