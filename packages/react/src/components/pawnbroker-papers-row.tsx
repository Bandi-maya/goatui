"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerPapersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Documents named on the intake form. */
  papers: PawnbrokerPaper[];
}

export interface PawnbrokerPaper {
  id: string;
  /** Document as written. */
  label: string;
  /** True when the desk has sighted it. */
  sighted: boolean;
}

/** An intake papers row. A boxed line for each document, ticked and solid when sighted and an empty box with the word waiting when not, and a line in words (Papers 2 of 3 sighted). States are props from the desk, nothing is advised. */
const PawnbrokerPapersRow = React.forwardRef<HTMLDivElement, PawnbrokerPapersRowProps>(({ papers, className, ...props }, ref) => {
  const n = papers.filter((p) => p.sighted).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{papers.map((p) => (<li key={p.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", p.sighted ? "bg-foreground text-background" : "bg-card")}>{p.sighted ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span className="flex-1">{p.label}</span><span className="shrink-0 font-semibold">{p.sighted ? "sighted" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{papers.length === 0 ? "Papers none named" : `Papers ${n} of ${papers.length} sighted`}</p>
    </div>
  );
});
PawnbrokerPapersRow.displayName = "PawnbrokerPapersRow";

export { PawnbrokerPapersRow };
