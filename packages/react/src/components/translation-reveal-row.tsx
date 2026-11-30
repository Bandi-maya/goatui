"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TranslationRevealRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  /** Sentence in the language being learned. */
  source: string;
  /** Translation, hidden until revealed. */
  translation: string;
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealedChange?: (revealed: boolean) => void;
}

/** A sentence with a hidden translation. The translation line shows a dashed Hidden bar until you press Show translation, then the text, and the button turns to Hide. */
const TranslationRevealRow = React.forwardRef<HTMLDivElement, TranslationRevealRowProps>(({ source, translation, revealed, defaultRevealed = false, onRevealedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultRevealed), open = revealed ?? inner, id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-base font-semibold text-foreground">{source}</p>
      <div className="mt-2 flex items-center gap-2">
        <p id={id} className={cn("min-h-9 min-w-0 flex-1 rounded-md px-2 py-1.5 text-sm", open ? "text-foreground" : "border border-dashed border-muted-foreground text-muted-foreground")}>{open ? translation : "Hidden"}</p>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => { setInner(!open); onRevealedChange?.(!open); }} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">{open ? "Hide" : "Show translation"}</button>
      </div>
    </div>
  );
});
TranslationRevealRow.displayName = "TranslationRevealRow";

export { TranslationRevealRow };
