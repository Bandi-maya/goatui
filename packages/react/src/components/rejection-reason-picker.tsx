"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export interface RejectionResult { reason: string; note?: string; sendEmail: boolean }
export interface RejectionReasonPickerProps {
  reasons: readonly string[];
  /** The reason that asks for a free-text note. Default "Other". */
  otherLabel?: string;
  onConfirm?: (result: RejectionResult) => void;
  className?: string;
}

/** Why a candidate is not moving on. Needs a reason (and a note for "Other"); optionally sends the candidate an email. */
function RejectionReasonPicker({ reasons, otherLabel = "Other", onConfirm, className }: RejectionReasonPickerProps) {
  const uid = React.useId();
  const [reason, setReason] = React.useState("");
  const [note, setNote] = React.useState("");
  const [email, setEmail] = React.useState(true);
  const [done, setDone] = React.useState(false);
  const all = reasons.includes(otherLabel) ? reasons : [...reasons, otherLabel];
  const ok = !!reason && (reason !== otherLabel || note.trim().length > 0);
  return (
    <fieldset className={cn(card, "w-full max-w-md space-y-2")} disabled={done}>
      <legend className="px-1 text-sm font-semibold text-foreground">Reason for rejection</legend>
      <div role="radiogroup" aria-label="Reason" className="grid gap-1">
        {all.map((r) => <label key={r} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm text-foreground hover:bg-muted has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"><input type="radio" name={uid} value={r} checked={reason === r} onChange={() => setReason(r)} className="h-4 w-4 accent-primary" />{r}</label>)}
      </div>
      {reason === otherLabel && <div><label htmlFor={`${uid}n`} className="text-sm text-foreground">Note</label><textarea id={`${uid}n`} value={note} onChange={(e) => setNote(e.target.value)} rows={2} className="w-full rounded-lg border border-border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></div>}
      <label className="flex min-h-11 items-center gap-2 text-sm text-foreground"><input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} className="h-4 w-4 accent-primary" />Email the candidate</label>
      <p role="status" className="text-sm text-muted-foreground">{done ? "Rejection recorded." : ""}</p>
      {!done && <button type="button" disabled={!ok} className={cn(smallBtn, "w-full bg-destructive text-destructive-foreground hover:bg-destructive")} onClick={() => { setDone(true); onConfirm?.({ reason, note: reason === otherLabel ? note.trim() : undefined, sendEmail: email }); }}>Reject candidate</button>}
    </fieldset>
  );
}

export { RejectionReasonPicker };
