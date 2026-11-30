"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProofItem {
  id: string;
  /** What to show, for example Photo of the item before it was lost. */
  label: string;
  /** Whether it has been given at the start. */
  provided?: boolean;
}

export interface OwnershipProofRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Proofs the office asks for. */
  proofs: ProofItem[];
  /** Called with the proof id and whether it is now given. */
  onProofChange?: (id: string, provided: boolean) => void;
}

/** A claim proof of ownership row. A checklist of the proofs the office asks for, each a checkbox button with Given or Still needed in words and a mark, and a count (2 of 3 given). Proofs and labels are props, nothing is checked or judged. */
const OwnershipProofRow = React.forwardRef<HTMLDivElement, OwnershipProofRowProps>(({ proofs, onProofChange, className, ...props }, ref) => {
  const [done, setDone] = React.useState<Record<string, boolean>>(() => Object.fromEntries(proofs.map((p) => [p.id, !!p.provided])));
  const n = proofs.filter((p) => done[p.id]).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", n === proofs.length && proofs.length > 0 ? "border-success" : "border-border", className)} {...props}>
      <p role="status" className="mb-1 text-sm font-semibold text-foreground">{n} of {proofs.length} given</p>
      <ul className="flex flex-col gap-1">
        {proofs.map((p) => {
          const on = !!done[p.id];
          return (
            <li key={p.id}><button type="button" role="checkbox" aria-checked={on} onClick={() => { setDone((d) => ({ ...d, [p.id]: !on })); onProofChange?.(p.id, !on); }} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", on ? "border-primary text-foreground" : "border-border")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
              <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{p.label}</span><span className="text-muted-foreground">{on ? "Given" : "Still needed"}</span></span>
            </button></li>
          );
        })}
      </ul>
    </div>
  );
});
OwnershipProofRow.displayName = "OwnershipProofRow";

export { OwnershipProofRow };
