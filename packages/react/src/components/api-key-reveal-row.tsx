"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/dev-utils";

export interface ApiKeyRevealRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  name: string;
  /** The key. Masked except the last four characters until revealed. */
  secret: string;
  createdLabel?: string;
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealedChange?: (revealed: boolean) => void;
  /** Called after the user confirms a rotate. */
  onRotate?: () => void;
}

const btn = cn("min-h-11 rounded-full bg-secondary px-3 text-xs font-semibold text-secondary-foreground", focusRing);

/** An API key row. The key is masked by default. Rotate asks for a second press to confirm. */
const ApiKeyRevealRow = React.forwardRef<HTMLDivElement, ApiKeyRevealRowProps>(({ name, secret, createdLabel, revealed, defaultRevealed = false, onRevealedChange, onRotate, className, ...props }, ref) => {
  const [show, setShow] = useControllable(revealed, defaultRevealed, onRevealedChange);
  const [confirm, setConfirm] = React.useState(false);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[560px] flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="min-w-0 flex-1">
        <strong className="block truncate text-sm">{name}</strong>
        <code className="block truncate font-mono text-xs text-muted-foreground" aria-label={show ? "API key" : "API key hidden"}>{show ? secret : `${"•".repeat(12)}${secret.slice(-4)}`}</code>
        {createdLabel ? <span className="text-xs text-muted-foreground">{createdLabel}</span> : null}
      </div>
      <button type="button" aria-pressed={show} onClick={() => setShow(!show)} className={btn}>{show ? "Hide" : "Reveal"}</button>
      {onRotate ? (confirm ? (
        <span className="flex gap-2" role="group" aria-label="Confirm rotate">
          <button type="button" onClick={() => { setConfirm(false); onRotate(); }} className={cn(btn, "bg-destructive text-background")}>Confirm rotate</button>
          <button type="button" onClick={() => setConfirm(false)} className={btn}>Cancel</button>
        </span>
      ) : <button type="button" onClick={() => setConfirm(true)} className={btn}>Rotate</button>) : null}
    </div>
  );
});
ApiKeyRevealRow.displayName = "ApiKeyRevealRow";

export { ApiKeyRevealRow };
