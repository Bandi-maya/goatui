"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DocumentsListRowProps extends Base {
  documents: { name: string; kind?: string }[];
}

/** Documents list row with a count. */
export const DocumentsListRow = React.forwardRef<HTMLDivElement, DocumentsListRowProps>(({ documents, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Documents"} · {documents.length}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {documents.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.name}</span>{it.kind && <span className="shrink-0 text-xs text-muted-foreground">{it.kind}</span>}</li>)}
      </ul>
    </div>
  );
});
DocumentsListRow.displayName = "DocumentsListRow";
