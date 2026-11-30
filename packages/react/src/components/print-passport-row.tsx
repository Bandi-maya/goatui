"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrintSpecStatus = "meets" | "check" | "unknown";

export interface PrintSpec {
  id: string;
  /** Spec label, for example Head height. */
  label: string;
  /** Required value text, for example 32 to 36 mm. */
  required: string;
  /** Status of the photo against the spec, set by the parent. */
  status: PrintSpecStatus;
}

export interface PrintPassportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Document and country, for example Passport, fictional country. */
  document: string;
  /** Photo size text, for example 35 x 45 mm. */
  size: string;
  /** Specs and the status of the photo against each. */
  specs: PrintSpec[];
}

const SPW: Record<PrintSpecStatus, string> = { meets: "Meets", check: "Needs a check", unknown: "Not checked" };

/** A passport photo spec row. The document and size, then each spec with the required value and a status in words (Meets, Needs a check, Not checked) with a mark or dashed frame. A line counts the specs that meet (3 of 4 specs meet). Statuses come from the parent, the row measures nothing. */
const PrintPassportRow = React.forwardRef<HTMLDivElement, PrintPassportRowProps>(({ document, size, specs, className, ...props }, ref) => {
  const n = specs.filter((s) => s.status === "meets").length;
  const open = specs.some((s) => s.status === "check");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", open ? "border-dashed border-warning" : n === specs.length && specs.length > 0 ? "border-success" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{document}</p><p className="text-xs font-semibold text-foreground">{size}</p></div>
      <ul className="mt-1 flex flex-col gap-1">{specs.map((s) => <li key={s.id} className="flex items-start justify-between gap-2 text-xs"><span className="min-w-0"><span className="block font-semibold text-foreground">{s.label}</span><span className="text-muted-foreground">{s.required}</span></span><span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground">{s.status === "meets" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{SPW[s.status]}</span></li>)}</ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{n} of {specs.length} specs meet</p>
    </div>
  );
});
PrintPassportRow.displayName = "PrintPassportRow";

export { PrintPassportRow };
