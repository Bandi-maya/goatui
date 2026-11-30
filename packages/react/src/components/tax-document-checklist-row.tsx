"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TaxDocumentChecklistRowProps extends Base {
  /** Document name, for example "W-2 from Acme". */
  document: string;
  /** True once the client sent it. */
  received: boolean;
  /** Short note. */
  note?: string;
  onMarkReceived?: () => void;
}

/** Tax document checklist row. Says Received or Needed. */
export const TaxDocumentChecklistRow = React.forwardRef<HTMLDivElement, TaxDocumentChecklistRowProps>(({ document, received, note, onMarkReceived, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? document}</p>
        {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", received ? "bg-success/15" : "bg-warning/20")}>{received ? "Received" : "Needed"}</span>
      {onMarkReceived && !received && <button type="button" onClick={onMarkReceived} aria-label={`Mark ${document} received`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Got it</button>}
    </div>
  );
});
TaxDocumentChecklistRow.displayName = "TaxDocumentChecklistRow";
