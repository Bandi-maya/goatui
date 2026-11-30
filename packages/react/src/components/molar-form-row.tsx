"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MolarForm {
  id: string;
  /** Form as written, for example Medical history. */
  name: string;
  /** True once the front desk has it. */
  done: boolean;
}

export interface MolarFormRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Intake forms for the visit. */
  forms: MolarForm[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An intake forms row. Each form with a tick and Done, or an empty box and To do, and a line counting them (2 of 3 forms done). Which forms are done is set by the front desk as props. */
const MolarFormRow = React.forwardRef<HTMLDivElement, MolarFormRowProps>(({ forms, className, ...props }, ref) => {
  const n = forms.filter((f) => f.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {forms.map((f) => (
          <li key={f.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", f.done ? "border-border" : "border-dashed border-border")}><span className="flex items-center gap-2">{f.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span aria-hidden className="block h-3 w-3 shrink-0 rounded-md border-2 border-foreground" />}<span className="text-sm font-semibold">{f.name}</span></span><span className="font-semibold">{f.done ? "Done" : "To do"}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(forms.length, "form")} done</p>
    </div>
  );
});
MolarFormRow.displayName = "MolarFormRow";

export { MolarFormRow };
