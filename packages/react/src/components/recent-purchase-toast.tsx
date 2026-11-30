"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecentPurchaseToastProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Who bought, such as "Maya from Pune". */
  buyer: string;
  product: string;
  /** Relative time text, such as "2 minutes ago". */
  timeAgo: string;
  /** Milliseconds before it dismisses itself. 0 keeps it open. */
  duration?: number;
  onDismiss?: () => void;
}

/** A recent purchase toast. It fades in, dismisses on its timer or on Escape, pauses its timer while hovered or focused, and has a 44px close. */
const RecentPurchaseToast = React.forwardRef<HTMLDivElement, RecentPurchaseToastProps>(({ buyer, product, timeAgo, duration = 6000, onDismiss, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(true);
  const [paused, setPaused] = React.useState(false);
  const close = React.useCallback(() => { setOpen(false); onDismiss?.(); }, [onDismiss]);
  React.useEffect(() => { if (!open || paused || duration <= 0) return; const t = setTimeout(close, duration); return () => clearTimeout(t); }, [open, paused, duration, close]);
  if (!open) return null;
  return (
    <div ref={ref} role="status" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onKeyDown={(e) => { if (e.key === "Escape") close(); }} className={cn("flex w-80 max-w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 pl-4 shadow-lg", className)} {...props}>
      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
      <p className="m-0 min-w-0 flex-1 text-sm leading-5 text-foreground"><span className="font-medium">{buyer}</span> bought <span className="font-medium">{product}</span><span className="block text-xs text-muted-foreground">{timeAgo}</span></p>
      <button type="button" aria-label="Dismiss" onClick={close} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">x</button>
    </div>
  );
});
RecentPurchaseToast.displayName = "RecentPurchaseToast";

export { RecentPurchaseToast };
