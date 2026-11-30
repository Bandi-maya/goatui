"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrintProofStatus = "waiting" | "approved" | "changes";

export interface PrintProofRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Proof name, for example Wedding book, proof 2. */
  proof: string;
  /** Version text, for example Version 2, sent 11 Oct. */
  version?: string;
  /** Initial status. Defaults to waiting. */
  defaultStatus?: PrintProofStatus;
  /** Called when the proof is approved. */
  onApprove?: () => void;
  /** Called when changes are requested. */
  onRequestChanges?: () => void;
}

const PW: Record<PrintProofStatus, string> = { waiting: "Waiting for your approval", approved: "Approved", changes: "Changes requested" };
const PB: Record<PrintProofStatus, string> = { waiting: "border-border", approved: "border-success", changes: "border-dashed border-warning" };

/** A proof approval row. The proof and version, the status in words (Waiting for your approval, Approved, Changes requested) with a success or dashed warning frame, and Approve and Request changes buttons while it is waiting. A decision can be undone with Reopen. The parent owns what happens next, the row only reports the choice. */
const PrintProofRow = React.forwardRef<HTMLDivElement, PrintProofRowProps>(({ proof, version, defaultStatus = "waiting", onApprove, onRequestChanges, className, ...props }, ref) => {
  const [s, setS] = React.useState<PrintProofStatus>(defaultStatus);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", PB[s], className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{proof}</p>
      {version && <p className="text-xs text-muted-foreground">{version}</p>}
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{s === "approved" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{PW[s]}</p>
      <div className="mt-2 flex flex-wrap gap-2">{s === "waiting" ? <><button type="button" onClick={() => { setS("approved"); onApprove?.(); }} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Approve</button><button type="button" onClick={() => { setS("changes"); onRequestChanges?.(); }} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Request changes</button></> : <button type="button" onClick={() => setS("waiting")} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Reopen</button>}</div>
    </div>
  );
});
PrintProofRow.displayName = "PrintProofRow";

export { PrintProofRow };
