"use client";

import * as React from "react";
import { dangerBtn, quietBtn } from "../lib/legal-kit";
import { card } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface AccountDeletionFlowProps {
  /** Text the person must type to confirm. Default "DELETE". */
  confirmText?: string;
  /** What will be removed, one line each. */
  consequences?: readonly string[];
  /** Days before data is removed for good. Shown in the final message. */
  graceDays?: number;
  /** Called when deletion is confirmed. */
  onConfirm?: () => void;
  className?: string;
}

/** Three-step deletion: read what is lost, type the confirm word, done with a cancel window. Delete stays off until the word matches exactly. */
function AccountDeletionFlow({ confirmText = "DELETE", consequences = ["Your profile and settings", "Your saved content", "Access to paid features"], graceDays = 30, onConfirm, className }: AccountDeletionFlowProps) {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [text, setText] = React.useState("");
  const uid = React.useId();
  return (
    <section aria-label="Delete account" className={cn(card, "w-full max-w-md", className)}>
      <p className="text-xs text-muted-foreground" aria-live="polite">Step {step} of 3</p>
      {step === 1 && <><h3 className="text-base font-semibold">Delete your account?</h3><p className="mt-1 text-sm text-muted-foreground">This removes:</p><ul className="mt-1 list-disc pl-5 text-sm">{consequences.map((c) => <li key={c}>{c}</li>)}</ul><div className="mt-3 flex gap-2"><button type="button" className={quietBtn}>Keep my account</button><button type="button" className={dangerBtn} onClick={() => setStep(2)}>Continue</button></div></>}
      {step === 2 && <><h3 className="text-base font-semibold">Confirm deletion</h3><label htmlFor={uid} className="mt-1 block text-sm text-muted-foreground">Type {confirmText} to confirm.</label><input id={uid} value={text} autoFocus autoComplete="off" onChange={(e) => setText(e.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><div className="mt-3 flex gap-2"><button type="button" className={quietBtn} onClick={() => { setStep(1); setText(""); }}>Back</button><button type="button" className={dangerBtn} disabled={text !== confirmText} onClick={() => { setStep(3); onConfirm?.(); }}>Delete account</button></div></>}
      {step === 3 && <div role="status"><h3 className="text-base font-semibold">Deletion scheduled</h3><p className="mt-1 text-sm text-muted-foreground">Your data is removed in {graceDays} days. Sign in before then to cancel.</p></div>}
    </section>
  );
}

export { AccountDeletionFlow };
