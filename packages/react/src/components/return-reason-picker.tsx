"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";


/* Roving radio helper: arrow keys move the choice and focus. */
function useRadioKeys<T extends string>(ids: T[], value: T | null, onChange: (v: T) => void, disabled: (id: T) => boolean = () => false) {
  const refs = React.useRef<(HTMLElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let step = 1; step <= ids.length; step++) {
      const j = (i + d * step + ids.length * step) % ids.length;
      if (!disabled(ids[j])) { onChange(ids[j]); refs.current[j]?.focus(); return; }
    }
  };
  const tab = (i: number) => (value === ids[i] || (value === null && ids.findIndex((x) => !disabled(x)) === i) ? 0 : -1);
  return { refs, onKeyDown, tab };
}
export interface ReturnReason { id: string; label: string; /** Show a photo hint when picked. */ needsPhoto?: boolean }

export interface ReturnReasonPickerProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  reasons: ReturnReason[];
  value: string | null;
  onValueChange: (id: string) => void;
  /** Text under a reason that needs a photo. */
  photoHint?: string;
}

/** Radio list of return reasons. Reasons that need proof show a photo hint. */
export const ReturnReasonPicker = React.forwardRef<HTMLDivElement, ReturnReasonPickerProps>(({ reasons, value, onValueChange, photoHint = "Add a photo of the issue to speed up your refund.", className, label, ...props }, ref) => {
  const k = useRadioKeys(reasons.map((r) => r.id), value, onValueChange);
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Reason for return"} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      {reasons.map((r, i) => {
        const on = r.id === value;
        return (
          <div key={r.id} className="grid gap-1">
            <button ref={(el) => { k.refs.current[i] = el; }} type="button" role="radio" aria-checked={on} tabIndex={k.tab(i)} onClick={() => onValueChange(r.id)} onKeyDown={(e) => k.onKeyDown(e, i)} className={cn("box-border flex h-10 w-full appearance-none items-center gap-2 rounded-lg border bg-card px-3 text-left text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary" : "border-border hover:bg-muted")}>
              <span aria-hidden="true" className={cn("grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-primary" : "border-muted-foreground")}>{on && <span className="size-2 rounded-full bg-primary" />}</span>{r.label}
            </button>
            {on && r.needsPhoto && <p className="m-0 pl-2 text-xs text-muted-foreground">{photoHint}</p>}
          </div>
        );
      })}
    </div>
  );
});
ReturnReasonPicker.displayName = "ReturnReasonPicker";
