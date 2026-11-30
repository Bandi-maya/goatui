"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell, focusRing, useControllable } from "../lib/ins-utils";

export interface ClaimDocument {
  id: string;
  label: string;
  required?: boolean;
}

export interface ClaimDocumentChecklistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  documents: readonly ClaimDocument[];
  /** Ids of documents that are provided. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: string[]) => void;
}

/** Documents needed for a claim with a progress meter. Names the required ones still missing. */
const ClaimDocumentChecklist = React.forwardRef<HTMLDivElement, ClaimDocumentChecklistProps>(({ documents, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [got, setGot] = useControllable<readonly string[]>(value, defaultValue, (v) => onValueChange?.([...v]));
  const missing = documents.filter((d) => d.required && !got.includes(d.id));
  const toggle = (id: string) => setGot(got.includes(id) ? got.filter((g) => g !== id) : [...got, id]);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div className="flex justify-between text-sm"><strong>Documents</strong><span className="tabular-nums text-muted-foreground">{got.length} of {documents.length}</span></div>
      <Meter value={got.length} max={documents.length} label="Documents provided" className="mt-2" />
      <ul className="mt-2">
        {documents.map((d) => (
          <li key={d.id}>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
              <input type="checkbox" checked={got.includes(d.id)} onChange={() => toggle(d.id)} className={cn("size-5 accent-primary", focusRing)} />
              <span className={cn(got.includes(d.id) && "text-muted-foreground line-through")}>{d.label}{d.required ? <span className="text-xs text-muted-foreground"> (required)</span> : null}</span>
            </label>
          </li>
        ))}
      </ul>
      <p role="status" className={cn("mt-1 text-xs", missing.length ? "text-warning" : "text-success")}>{missing.length ? `Still needed: ${missing.map((m) => m.label).join(", ")}` : "All required documents provided"}</p>
    </div>
  );
});
ClaimDocumentChecklist.displayName = "ClaimDocumentChecklist";

export { ClaimDocumentChecklist };
