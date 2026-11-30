"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlossaryPopoverProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** The word or phrase shown in the text. */
  term: string;
  /** Meaning shown in the popover. */
  definition: React.ReactNode;
  /** Optional example sentence. */
  example?: string;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A term with a dotted underline inside running text. Press, focus or hover to read the definition. Esc closes it. */
const GlossaryPopover = React.forwardRef<HTMLSpanElement, GlossaryPopoverProps>(({ term, definition, example, open, onOpenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(false);
  const isOpen = open ?? inner;
  const set = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  const id = React.useId();
  return (
    <span ref={ref} className={cn("relative inline-block", className)} onMouseEnter={() => set(true)} onMouseLeave={() => set(false)} {...props}>
      <button type="button" aria-expanded={isOpen} aria-describedby={isOpen ? id : undefined} onClick={() => set(!isOpen)} onFocus={() => set(true)} onBlur={() => set(false)} onKeyDown={(e) => { if (e.key === "Escape") set(false); }} className="rounded-sm underline decoration-dotted decoration-muted-foreground underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{term}</button>
      {isOpen && (
        <span role="tooltip" id={id} className="absolute left-0 top-full z-20 mt-2 block w-64 rounded-md border border-border bg-popover p-3 text-left text-sm text-popover-foreground shadow-md">
          <span className="block font-medium">{term}</span>
          <span className="mt-0.5 block text-muted-foreground">{definition}</span>
          {example && <span className="mt-2 block border-l-2 border-border pl-2 text-xs italic text-muted-foreground">{example}</span>}
        </span>
      )}
    </span>
  );
});
GlossaryPopover.displayName = "GlossaryPopover";

export { GlossaryPopover };
