"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ResidenceDocument {
  id: string;
  name: string;
}

export interface ResidenceProofCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Customer name. */
  customer: string;
  /** Documents the technician can tick off. */
  documents: ResidenceDocument[];
  /** How many documents are needed. Supplied by the parent. */
  needed?: number;
  /** Controlled list of seen document ids. */
  seen?: string[];
  /** Initial list of seen document ids when uncontrolled. */
  defaultSeen?: string[];
  /** Called with the seen ids when they change. */
  onSeenChange?: (seen: string[]) => void;
}

/** A proof of residence check row. The customer, each document as a checkbox button that shows Seen or Not seen, and a state in words (Proof complete, Needs 1 more document) with a frame from the success and warning tokens. The number needed comes from the parent. */
const ResidenceProofCheckRow = React.forwardRef<HTMLDivElement, ResidenceProofCheckRowProps>(({ customer, documents, needed = 1, seen, defaultSeen = [], onSeenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSeen);
  const cur = seen ?? inner;
  const flip = (id: string) => { const n = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (seen === undefined) setInner(n); onSeenChange?.(n); };
  const count = documents.filter((d) => cur.includes(d.id)).length, short = Math.max(0, needed - count);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", short === 0 ? "border-success" : "border-warning", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{customer}</p>
      <ul className="mt-1.5 flex flex-col gap-1.5">
        {documents.map((d) => {
          const on = cur.includes(d.id);
          return <li key={d.id}><button type="button" role="checkbox" aria-checked={on} onClick={() => flip(d.id)} className="flex min-h-10 w-full items-center gap-2 rounded-md border-2 border-border px-2 text-left text-xs text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><span aria-hidden className="flex h-4 w-4 shrink-0 items-center justify-center rounded-md border-2 border-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span><span className="flex-1 break-words">{d.name}</span><span className="font-semibold">{on ? "Seen" : "Not seen"}</span></button></li>;
        })}
      </ul>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{short === 0 ? "Proof complete" : `Needs ${short} more ${short === 1 ? "document" : "documents"}`}</p>
    </div>
  );
});
ResidenceProofCheckRow.displayName = "ResidenceProofCheckRow";

export { ResidenceProofCheckRow };
