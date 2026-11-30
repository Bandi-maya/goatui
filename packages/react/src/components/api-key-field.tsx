"use client";

import * as React from "react";
import { CopyButton } from "../lib/dev-kit";
import { cn } from "../lib/utils";

export interface ApiKeyFieldProps {
  /** The secret. Held in memory only; masked until Reveal is pressed. */
  value: string;
  label?: string;
  /** Characters of the end of the key left visible while masked. Default 4. */
  visibleTail?: number;
  /** Called when the key is revealed or hidden. */
  onRevealChange?: (revealed: boolean) => void;
  className?: string;
}

/** Masked API key with Reveal and Copy. Copy always uses the full key, and the key hides again on blur of the field group after a reveal. */
function ApiKeyField({ value, label = "API key", visibleTail = 4, onRevealChange, className }: ApiKeyFieldProps) {
  const [show, setShow] = React.useState(false);
  const id = React.useId();
  const masked = "•".repeat(Math.max(8, value.length - visibleTail)) + value.slice(-visibleTail);
  const set = (v: boolean) => { setShow(v); onRevealChange?.(v); };
  return (
    <div className={cn("w-full", className)} onBlur={(e) => { if (show && !e.currentTarget.contains(e.relatedTarget as Node)) set(false); }}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-foreground">{label}</label>
      <div className="flex items-center gap-1 rounded-xl border border-input bg-background pl-3">
        <input id={id} readOnly value={show ? value : masked} aria-label={label} spellCheck={false} autoComplete="off" className="min-h-11 min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground outline-none" />
        <button type="button" aria-pressed={show} aria-label={show ? `Hide ${label}` : `Reveal ${label}`} onClick={() => set(!show)} className="min-h-11 rounded-lg px-3 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{show ? "Hide" : "Reveal"}</button>
        <CopyButton text={value} label={`Copy ${label}`} />
      </div>
    </div>
  );
}

export { ApiKeyField };
