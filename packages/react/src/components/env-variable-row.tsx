"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/dev-utils";

export interface EnvVariableRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  name: string;
  value: string;
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealedChange?: (revealed: boolean) => void;
  onRemove?: () => void;
}

const btn = cn("min-h-11 rounded-full bg-secondary px-3 text-xs font-semibold text-secondary-foreground", focusRing);

/** An environment variable. The value is masked until revealed. */
const EnvVariableRow = React.forwardRef<HTMLDivElement, EnvVariableRowProps>(({ name, value, revealed, defaultRevealed = false, onRevealedChange, onRemove, className, ...props }, ref) => {
  const [show, setShow] = useControllable(revealed, defaultRevealed, onRevealedChange);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[560px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <code className="w-40 shrink-0 truncate font-mono text-xs font-bold">{name}</code>
      <code className="min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground" aria-label={show ? `${name} value` : `${name} value hidden`}>{show ? value : "•".repeat(Math.min(12, Math.max(6, value.length)))}</code>
      <button type="button" aria-pressed={show} aria-label={`${show ? "Hide" : "Show"} ${name}`} onClick={() => setShow(!show)} className={btn}>{show ? "Hide" : "Show"}</button>
      {onRemove ? <button type="button" aria-label={`Remove ${name}`} onClick={onRemove} className={btn}>Remove</button> : null}
    </div>
  );
});
EnvVariableRow.displayName = "EnvVariableRow";

export { EnvVariableRow };
