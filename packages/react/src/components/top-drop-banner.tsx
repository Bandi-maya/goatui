"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/overlay-utils";

export interface TopDropBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Use "fixed" to pin to the viewport. Default pins to the nearest positioned parent. */
  position?: "absolute" | "fixed";
}

/** A banner that drops in from the top edge. Announces itself politely. */
const TopDropBanner = React.forwardRef<HTMLDivElement, TopDropBannerProps>(
  ({ title, description, actionLabel, onAction, open, defaultOpen = true, onOpenChange, position = "absolute", className, ...props }, ref) => {
    const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
    if (!isOpen) return null;
    return (
      <div ref={ref} role="status" className={cn(position, "inset-x-3 top-3 z-40 flex items-center gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground shadow-lg animate-in slide-in-from-top-4 fade-in duration-300 motion-reduce:animate-none", className)} {...props}>
        <div className="min-w-0 flex-1">
          <strong className="block text-sm">{title}</strong>
          {description ? <span className="text-xs text-muted-foreground">{description}</span> : null}
        </div>
        {actionLabel ? (
          <button type="button" onClick={onAction} className={cn("min-h-11 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-transform active:scale-[0.96]", focusRing)}>
            {actionLabel}
          </button>
        ) : null}
        <button type="button" aria-label="Dismiss" onClick={() => setOpen(false)} className={cn("grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground", focusRing)}>✕</button>
      </div>
    );
  }
);
TopDropBanner.displayName = "TopDropBanner";

export { TopDropBanner };
