"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreContactRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Contact details the desk asks for. */
  fields: BarreField[];
}

export interface BarreField {
  id: string;
  /** Label as written, for example Phone. */
  label: string;
  /** Value as written. Empty or missing means not on file. */
  value?: string;
}

/** A contact details row. Each detail the desk asks for with the value when there is one (a tick and On file) or Missing with a cross and a dashed frame, and a line that counts them (3 of 4 on file, All 4 on file). Values come from the member record, nothing is checked or sent. */
const BarreContactRow = React.forwardRef<HTMLDivElement, BarreContactRowProps>(({ fields, className, ...props }, ref) => {
  const have = fields.filter((f) => !!f.value);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {fields.map((f) => (
          <li key={f.id} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card p-3", f.value ? "border-border" : "border-dashed border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{f.label}</span><span className="block truncate text-xs text-muted-foreground">{f.value || "Nothing recorded"}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{f.value ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{f.value ? "On file" : "Missing"}</span>
          </li>))}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{have.length === fields.length ? `All ${fields.length} on file` : `${have.length} of ${fields.length} on file`}</p>
    </div>
  );
});
BarreContactRow.displayName = "BarreContactRow";

export { BarreContactRow };
