"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskDocsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Documents on the table by kind. */
  kinds: NotarydeskKind[];
}

export interface NotarydeskKind {
  id: string;
  /** Kind as written. */
  label: string;
  /** Documents of the kind. */
  count: number;
}

/** A documents by kind row. One line per kind with a square for each document and a line in words (Deed 2, Affidavit 3, 5 documents). Counts are props from the desk, nothing is advised. */
const NotarydeskDocsRow = React.forwardRef<HTMLDivElement, NotarydeskDocsRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{kinds.map((k) => (<li key={k.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-24 shrink-0">{k.label}</span><span className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(k.count, 12) }, (_, i) => (<span key={i} className="h-6 w-5 rounded-md border-2 border-foreground bg-card" />))}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${kinds.map((k) => `${k.label} ${k.count}`).join(", ")}, ${total} ${total === 1 ? "document" : "documents"}`}</p>
    </div>
  );
});
NotarydeskDocsRow.displayName = "NotarydeskDocsRow";

export { NotarydeskDocsRow };
