"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/overlay-utils";

export interface CookieConsentBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  description?: React.ReactNode;
  acceptLabel?: string;
  rejectLabel?: string;
  customizeLabel?: string;
  onAccept?: () => void;
  onReject?: () => void;
  onCustomize?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  position?: "absolute" | "fixed";
}

/** A consent bar pinned to the bottom edge. Closes once a choice is made. */
const CookieConsentBar = React.forwardRef<HTMLDivElement, CookieConsentBarProps>(
  (
    { title = "We use cookies", description = "They keep you signed in and help us see what works.", acceptLabel = "Accept all", rejectLabel = "Reject", customizeLabel, onAccept, onReject, onCustomize, open, defaultOpen = true, onOpenChange, position = "absolute", className, ...props },
    ref
  ) => {
    const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
    if (!isOpen) return null;
    const btn = cn("min-h-11 rounded-full px-4 text-sm font-semibold transition-transform active:scale-[0.96]", focusRing);
    return (
      <div ref={ref} role="region" aria-label="Cookie consent" className={cn(position, "inset-x-3 bottom-3 z-40 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-lg animate-in slide-in-from-bottom-4 fade-in duration-300 motion-reduce:animate-none", className)} {...props}>
        <div className="min-w-[200px] flex-1">
          <strong className="block text-sm">{title}</strong>
          <span className="text-xs text-muted-foreground">{description}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {customizeLabel ? <button type="button" onClick={onCustomize} className={cn(btn, "text-muted-foreground hover:text-foreground")}>{customizeLabel}</button> : null}
          <button type="button" onClick={() => { onReject?.(); setOpen(false); }} className={cn(btn, "border border-border")}>{rejectLabel}</button>
          <button type="button" onClick={() => { onAccept?.(); setOpen(false); }} className={cn(btn, "bg-foreground text-background")}>{acceptLabel}</button>
        </div>
      </div>
    );
  }
);
CookieConsentBar.displayName = "CookieConsentBar";

export { CookieConsentBar };
