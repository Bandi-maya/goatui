"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/event-utils";

export interface PromoCodeFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "onSubmit"> {
  status?: "idle" | "applied" | "invalid";
  /** Code currently applied. Shown in the applied state. */
  appliedCode?: string;
  /** Message beside the field, such as "10% off" or "This code has expired". */
  message?: string;
  onApply?: (code: string) => void;
  onRemove?: () => void;
}

/** Promo code field. The parent decides if a code is valid. The applied and invalid states are written. */
const PromoCodeField = React.forwardRef<HTMLDivElement, PromoCodeFieldProps>(({ status = "idle", appliedCode, message, onApply, onRemove, className, ...props }, ref) => {
  const [code, setCode] = React.useState("");
  const id = React.useId();
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (code.trim()) onApply?.(code.trim().toUpperCase()); };
  return (
    <div ref={ref} className={cn("w-full max-w-[380px] text-card-foreground", className)} {...props}>
      {status === "applied" ? (
        <div className="flex items-center gap-3 rounded-2xl border border-success bg-card p-3 text-sm">
          <p role="status" className="flex-1"><strong>{appliedCode}</strong> applied{message ? ` · ${message}` : ""}</p>
          <button type="button" onClick={onRemove} className={cn("min-h-11 rounded-full bg-secondary px-4 font-semibold text-secondary-foreground", focusRing)}>Remove</button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex gap-2">
          <input aria-label="Promo code" aria-invalid={status === "invalid"} aria-describedby={status === "invalid" ? `${id}-m` : undefined} value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} autoCapitalize="characters" autoComplete="off" spellCheck={false} className={cn("min-h-11 min-w-0 flex-1 rounded-full border bg-background px-4 font-mono text-sm uppercase", status === "invalid" ? "border-destructive" : "border-input", focusRing)} />
          <button type="submit" disabled={!code.trim()} className={cn("min-h-11 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50", focusRing)}>Apply</button>
        </form>
      )}
      {status === "invalid" ? <p id={`${id}-m`} role="alert" className="mt-1 text-xs text-destructive">{message ?? "That code is not valid."}</p> : null}
    </div>
  );
});
PromoCodeField.displayName = "PromoCodeField";

export { PromoCodeField };
