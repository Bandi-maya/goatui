"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BulletSuggestionRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  text: string;
  /** Why it is better, for example "Adds a number". */
  reason?: string;
  onUse?: () => void;
  onDismiss?: () => void;
}

/** Suggested rewrite of a resume bullet with the reason and use or dismiss actions. */
export const BulletSuggestionRow = React.forwardRef<HTMLDivElement, BulletSuggestionRowProps>(({ text, reason, onUse, onDismiss, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-start gap-3 rounded-xl border border-dashed border-border bg-card p-3", className)} {...props}>
    <div className="w-0 min-w-0 flex-1"><p className="m-0 text-xs font-semibold text-primary">{label ?? "Suggestion"}</p><p className="m-0 text-sm text-foreground">{text}</p>{reason && <p className="m-0 mt-0.5 text-xs text-muted-foreground">{reason}</p>}</div>
    {onUse && <button type="button" onClick={onUse} className="box-border h-8 shrink-0 appearance-none rounded-lg border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Use</button>}
    {onDismiss && <button type="button" onClick={onDismiss} aria-label="Dismiss suggestion" className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-transform hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00D7"}</button>}
  </div>
));
BulletSuggestionRow.displayName = "BulletSuggestionRow";
