"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskSolesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pairs in by sole job kind. */
  kinds: KeykioskSole[];
}

export interface KeykioskSole {
  id: string;
  /** Job kind as written. */
  label: string;
  /** Pairs for the job kind. */
  count: number;
}

/** A sole jobs row. An oval sole for each job kind with its count inside it and the kind under it, and a line in words (Soles 14 pairs, Half 6, Full 5, Stitch 3). Counts are props from the desk, nothing is advised. */
const KeykioskSolesRow = React.forwardRef<HTMLDivElement, KeykioskSolesRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{kinds.map((k) => (<li key={k.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span className="flex h-8 w-16 items-center justify-center rounded-full border-2 border-foreground">{k.count}</span><span>{k.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 ? "Soles none in" : `Soles ${total} pairs, ${kinds.map((k) => `${k.label} ${k.count}`).join(", ")}`}</p>
    </div>
  );
});
KeykioskSolesRow.displayName = "KeykioskSolesRow";

export { KeykioskSolesRow };
