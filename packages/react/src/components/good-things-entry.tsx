"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GoodThingsEntryProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  /** Number of lines. */
  count?: number;
  values?: readonly string[];
  defaultValues?: readonly string[];
  onValuesChange?: (values: string[]) => void;
  legend?: string;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Three short lines for the good things of the day. Each line is numbered, a filled line gets a tick, and the count of lines written is stated under the group. */
const GoodThingsEntry = React.forwardRef<HTMLFieldSetElement, GoodThingsEntryProps>(({ count = 3, values, defaultValues = [], onValuesChange, legend = "Three good things today", className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(() => Array.from({ length: count }, (_, i) => defaultValues[i] ?? ""));
  const cur = Array.from({ length: count }, (_, i) => (values ?? inner)[i] ?? ""), filled = cur.filter((v) => v.trim()).length;
  return (
    <fieldset ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <legend className="px-1 text-sm font-semibold text-foreground">{legend}</legend>
      <div className="flex flex-col gap-2">
        {cur.map((v, i) => (
          <label key={i} className="flex items-center gap-2">
            <span aria-hidden className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 text-sm font-semibold tabular-nums", v.trim() ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground")}>{v.trim() ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i + 1}</span>
            <span className="sr-only">Good thing {i + 1}</span>
            <input type="text" value={v} onChange={(e) => { const n = [...cur]; n[i] = e.target.value; setInner(n); onValuesChange?.(n); }} className={cn("min-h-10 min-w-0 flex-1 rounded-md border-2 border-border bg-background px-2 text-sm text-foreground placeholder:text-muted-foreground", focus)} placeholder="Something that went well" />
          </label>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{filled === count ? "All written." : `${filled} of ${count} written.`}</p>
    </fieldset>
  );
});
GoodThingsEntry.displayName = "GoodThingsEntry";

export { GoodThingsEntry };
