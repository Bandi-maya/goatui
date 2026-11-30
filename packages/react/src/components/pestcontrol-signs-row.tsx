"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolSignsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Signs looked for with whether each was noted. */
  signs: PestcontrolSign[];
}

export interface PestcontrolSign {
  id: string;
  /** Sign as written. */
  label: string;
  /** True when the sign was noted. */
  noted: boolean;
}

/** A signs noted row. A ruled line for each sign with a solid dot and the word noted or an empty ring and the word none, and a line in words (Signs 2 of 4 noted). States are props from the desk, nothing is advised. */
const PestcontrolSignsRow = React.forwardRef<HTMLDivElement, PestcontrolSignsRowProps>(({ signs, className, ...props }, ref) => {
  const n = signs.filter((s) => s.noted).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="border-t-2 border-foreground">{signs.map((s) => (<li key={s.id} className="flex items-center gap-2 border-b-2 border-foreground py-1 text-xs font-bold text-foreground"><span className={cn("h-3 w-3 shrink-0 rounded-full border-2 border-foreground", s.noted ? "bg-foreground" : "bg-card")} /><span className="flex-1">{s.label}</span><span className="font-semibold">{s.noted ? "noted" : "none"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{signs.length === 0 ? "Signs none listed" : `Signs ${n} of ${signs.length} noted`}</p>
    </div>
  );
});
PestcontrolSignsRow.displayName = "PestcontrolSignsRow";

export { PestcontrolSignsRow };
