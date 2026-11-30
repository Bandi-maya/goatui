"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchFormsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Forms entries, each with its count. */
  forms: PharmacyhatchForm[];
}

export interface PharmacyhatchForm {
  id: string;
  /** Dose form as written, such as Tablets. */
  label: string;
  /** Packs in stock. */
  packs: number;
}

/** A dose forms row. A round tablet mark for each form with its pack count under it, the largest solid, and a line in words (Forms 3 forms, 40 packs, most Tablets). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchFormsRow = React.forwardRef<HTMLDivElement, PharmacyhatchFormsRowProps>(({ forms, className, ...props }, ref) => {
  const total = forms.reduce((a, x) => a + x.packs, 0);
  const top = Math.max(0, ...forms.map((x) => x.packs));
  const most = forms.find((x) => x.packs === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-1.5 text-xs font-bold tabular-nums">{forms.map((x) => (<li key={x.id} className={cn("flex min-w-0 flex-1 flex-col items-center gap-1 rounded-md border-2 border-foreground px-1 py-2", x === most ? "bg-foreground text-background" : "bg-card text-foreground")}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="2" y="6" width="16" height="8" rx="4" /><path d="M10 6v8" /></svg><span className="text-base">{x.packs}</span><span className="max-w-full truncate">{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{forms.length === 0 || !most || total === 0 ? "Forms none in stock" : `Forms ${forms.length} ${forms.length === 1 ? "form" : "forms"}, ${total} ${total === 1 ? "pack" : "packs"}, most ${most.label}`}</p>
    </div>
  );
});
PharmacyhatchFormsRow.displayName = "PharmacyhatchFormsRow";

export { PharmacyhatchFormsRow };
