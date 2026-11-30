"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlossaryTermProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** The word as it appears in the text. */
  term: string;
  /** What it means. */
  definition: string;
}

/** An inline term with a dotted underline. Hover, focus or press shows its definition in a small card. Escape closes it, and it works by touch because pressing toggles it. */
const GlossaryTerm = React.forwardRef<HTMLSpanElement, GlossaryTermProps>(({ term, definition, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  return (
    <span ref={ref} className={cn("relative inline-block", className)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(false); }} {...props}>
      <button type="button" aria-expanded={open} aria-describedby={open ? id : undefined} onClick={() => setOpen(!open)} onBlur={() => setOpen(false)} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }} className="inline cursor-help rounded-sm border-0 bg-transparent p-0 text-inherit underline decoration-dotted decoration-muted-foreground underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{term}</button>
      {open && <span id={id} role="tooltip" className="absolute left-0 top-full z-10 mt-1.5 block w-56 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-3 text-left text-sm font-normal leading-snug text-foreground shadow-lg"><span className="block text-xs font-semibold text-muted-foreground">{term}</span>{definition}</span>}
    </span>
  );
});
GlossaryTerm.displayName = "GlossaryTerm";
export { GlossaryTerm };
