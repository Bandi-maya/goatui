"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PairingSuggestionRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** The item being paired, for example a wine or a roast. */
  item: string;
  /** The suggested partner, for example a dish or a pastry. */
  partner: string;
  reason?: string;
  /** Match strength 0 to 100. */
  match?: number;
  onTry?: () => void;
  src?: string;
}

const strength = (m: number) => (m >= 85 ? "Great match" : m >= 65 ? "Good match" : "Worth a try");

/** Pairing suggestion with the reason and a match word. */
export const PairingSuggestionRow = React.forwardRef<HTMLDivElement, PairingSuggestionRowProps>(({ item, partner, reason, match, onTry, src, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">{src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <span aria-hidden className="text-lg">+</span>}</div>
    <div className="w-0 min-w-0 flex-1 overflow-hidden">
      <p className="m-0 truncate text-sm font-semibold text-foreground">{item} <span className="font-normal text-muted-foreground">with</span> {partner}</p>
      {reason && <p className="m-0 text-xs text-muted-foreground">{reason}</p>}
      {match !== undefined && <p className="m-0 text-xs font-medium tabular-nums text-foreground">{strength(match)} · {match}%</p>}
    </div>
    {onTry && <button type="button" onClick={onTry} aria-label={label ?? `Try ${item} with ${partner}`} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Try it</button>}
  </div>
));
PairingSuggestionRow.displayName = "PairingSuggestionRow";
