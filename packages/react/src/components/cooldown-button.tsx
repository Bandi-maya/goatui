"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CooldownButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Cooldown in seconds after each press. */
  cooldown: number;
  /** Small key hint such as Q. */
  keyHint?: string;
}

/** An ability button. After a press it fills back up over the cooldown, shows seconds left, and cannot be pressed until ready. */
const CooldownButton = React.forwardRef<HTMLButtonElement, CooldownButtonProps>(({ cooldown, keyHint, onClick, children, className, disabled, ...props }, ref) => {
  const [left, setLeft] = React.useState(0);
  React.useEffect(() => { if (left <= 0) return; const t = setTimeout(() => setLeft((l) => l - 1), 1000); return () => clearTimeout(t); }, [left]);
  const wait = left > 0;
  return (
    <button ref={ref} type="button" disabled={disabled || wait} aria-label={wait ? `${typeof children === "string" ? children : "Ability"}, ready in ${left} seconds` : undefined} onClick={(e) => { onClick?.(e); setLeft(cooldown); }} className={cn("relative h-14 min-w-14 overflow-hidden rounded-md border border-border bg-card px-3 text-sm font-medium text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed", className)} {...props}>
      {wait && <span aria-hidden className="absolute inset-x-0 bottom-0 bg-muted transition-[height] duration-1000 ease-linear motion-reduce:transition-none" style={{ height: `${(left / cooldown) * 100}%` }} />}
      <span className="relative">{wait ? <span className="tabular-nums text-muted-foreground">{left}</span> : children}</span>
      {keyHint && <span aria-hidden className="absolute right-1 top-0.5 text-[10px] text-muted-foreground">{keyHint}</span>}
    </button>
  );
});
CooldownButton.displayName = "CooldownButton";

export { CooldownButton };
