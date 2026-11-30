"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CaseReferenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Case reference, for example LP-20418. */
  reference: string;
  /** When the case was opened, as text. */
  opened?: string;
  /** Called when the copy button is pressed, with the reference. */
  onReferenceCopy?: (reference: string) => void;
}

/** A case reference row. The reference in large spaced type, when the case was opened, and a Copy reference button that reads Copied for a moment after it is pressed. The parent does the copying through onReferenceCopy. */
const CaseReferenceRow = React.forwardRef<HTMLDivElement, CaseReferenceRowProps>(({ reference, opened, onReferenceCopy, className, ...props }, ref) => {
  const [done, setDone] = React.useState(false);
  React.useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 2000); return () => clearTimeout(t); }, [done]);
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="text-xs text-muted-foreground">Case reference</p><p className="break-all text-lg font-semibold tracking-wide text-foreground">{reference}</p>{opened && <p className="text-xs text-muted-foreground">Opened {opened}</p>}</div>
      <button type="button" onClick={() => { onReferenceCopy?.(reference); setDone(true); }} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{done ? "Copied" : "Copy reference"}</button>
      <p role="status" className="sr-only">{done ? "Reference copied" : ""}</p>
    </div>
  );
});
CaseReferenceRow.displayName = "CaseReferenceRow";

export { CaseReferenceRow };
