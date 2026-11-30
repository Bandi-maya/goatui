"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { primaryBtn, quietBtn } from "../lib/legal-kit";

export interface AgeGateDialogProps {
  /** Minimum age. Default 18. */
  minAge?: number;
  /** Called with true when the person meets the age. */
  onResult?: (allowed: boolean) => void;
  /** Where to send people who do not meet the age. */
  exitHref?: string;
  defaultOpen?: boolean;
}

/** Age gate. The person enters a birth date; the dialog cannot be dismissed with Escape or the backdrop, only by answering. */
function AgeGateDialog({ minAge = 18, onResult, exitHref, defaultOpen = true }: AgeGateDialogProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const [dob, setDob] = React.useState("");
  const [denied, setDenied] = React.useState(false);
  const uid = React.useId();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const d = new Date(dob);
    if (Number.isNaN(d.getTime())) return;
    const now = new Date();
    let age = now.getFullYear() - d.getFullYear();
    if (now.getMonth() < d.getMonth() || (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())) age--;
    if (age >= minAge) { setOpen(false); onResult?.(true); } else { setDenied(true); onResult?.(false); }
  };
  return (
    <Dialog.Root open={open}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
        <Dialog.Content onEscapeKeyDown={(e) => e.preventDefault()} onPointerDownOutside={(e) => e.preventDefault()} onInteractOutside={(e) => e.preventDefault()} aria-describedby={`${uid}-d`} className="fixed top-1/2 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-xl outline-none">
          <Dialog.Title className="text-lg font-semibold">Confirm your age</Dialog.Title>
          <Dialog.Description id={`${uid}-d`} className="mt-1 text-sm text-muted-foreground">You must be {minAge} or older to enter.</Dialog.Description>
          {denied ? (
            <div className="mt-3"><p role="alert" className="text-sm text-destructive">Sorry, you do not meet the age requirement.</p>{exitHref && <a href={exitHref} className={`${quietBtn} mt-3`}>Leave</a>}</div>
          ) : (
            <form onSubmit={submit} className="mt-3 space-y-3"><div><label htmlFor={`${uid}-b`} className="text-sm">Date of birth</label><input id={`${uid}-b`} type="date" required value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></div><button type="submit" disabled={!dob} className={`${primaryBtn} w-full`}>Enter</button></form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export { AgeGateDialog };
