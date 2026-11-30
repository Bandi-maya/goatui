"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface GiftReceiptToggleRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  description?: string;
  /** Shown when on, for example the link to share. */
  shareText?: string;
  onCopyShare?: () => void;
}

/** Switch row that hides prices on the receipt so the order can be gifted. Shows a share link when on. */
export const GiftReceiptToggleRow = React.forwardRef<HTMLDivElement, GiftReceiptToggleRowProps>(({ checked, onCheckedChange, description = "Hides prices on the packing slip and receipt", shareText, onCopyShare, className, label, ...props }, ref) => {
  const id = React.useId();
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center justify-between gap-3"><div className="grid min-w-0"><span id={id} className="text-sm font-semibold text-foreground">{label ?? "Gift receipt"}</span><span className="text-xs text-muted-foreground">{description}</span></div>
        <button type="button" role="switch" aria-checked={checked} aria-labelledby={id} onClick={() => onCheckedChange(!checked)} className={cn("relative h-6 w-11 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", checked ? "bg-primary" : "bg-muted-foreground/40")}><span className={cn("absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-primary-foreground shadow transition-transform motion-reduce:transition-none", checked ? "translate-x-5" : "translate-x-0")} /></button></div>
      {checked && shareText && <div className="flex items-center justify-between gap-2 rounded-md bg-muted px-2.5 py-1.5"><span className="truncate font-mono text-xs text-foreground">{shareText}</span>{onCopyShare && <button type="button" onClick={onCopyShare} className="shrink-0 appearance-none rounded border-0 bg-transparent p-0.5 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Copy</button>}</div>}
    </div>
  );
});
GiftReceiptToggleRow.displayName = "GiftReceiptToggleRow";
