"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface RecipientTokenFieldProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  recipients: string[];
  /** Text in the input. */
  input: string;
  onInputChange: (value: string) => void;
  /** Called with the typed address on Enter, comma or blur. */
  onAdd: (address: string) => void;
  onRemove: (address: string) => void;
  /** Field label, for example "To". */
  fieldLabel?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Recipient tokens with an input. Invalid addresses show a word, not only a color. Backspace on empty input removes the last token. */
export const RecipientTokenField = React.forwardRef<HTMLDivElement, RecipientTokenFieldProps>(({ recipients, input, onInputChange, onAdd, onRemove, fieldLabel = "To", className, label, ...props }, ref) => {
  const commit = () => { const v = input.trim().replace(/,$/, ""); if (v) onAdd(v); };
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-start gap-2 rounded-xl border border-border bg-card px-3 py-2 focus-within:ring-2 focus-within:ring-ring", className)} {...props}>
      <span className="pt-1 text-xs font-semibold text-muted-foreground">{fieldLabel}</span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        {recipients.map((r) => { const bad = !EMAIL.test(r); return <span key={r} className={cn("inline-flex max-w-full items-center gap-1 rounded-full py-0.5 pl-2.5 pr-1 text-xs font-medium", bad ? "bg-destructive/15 text-destructive" : "bg-muted text-foreground")}><span className="truncate">{r}</span>{bad && <span className="font-semibold">Invalid</span>}<button type="button" onClick={() => onRemove(r)} aria-label={`Remove ${r}`} className="grid h-5 w-5 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-current hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00D7"}</button></span>; })}
        <input value={input} onChange={(e) => onInputChange(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); commit(); } else if (e.key === "Backspace" && !input && recipients.length) onRemove(recipients[recipients.length - 1]); }} aria-label={label ?? fieldLabel} placeholder={recipients.length ? "" : "name@example.com"} className="m-0 min-w-24 flex-1 border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
      </div>
    </div>
  );
});
RecipientTokenField.displayName = "RecipientTokenField";
