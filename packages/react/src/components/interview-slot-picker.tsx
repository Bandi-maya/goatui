"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, pillButton, useControllable } from "../lib/jobs-utils";

export interface InterviewSlot {
  id: string;
  day: string;
  time: string;
}

export interface InterviewSlotPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "onSelect" | "defaultValue"> {
  slots: readonly InterviewSlot[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  onConfirm?: (slot: InterviewSlot) => void;
  title?: string;
}

/** Pick one interview time. Arrow keys move and select. Confirm sends the choice. */
const InterviewSlotPicker = React.forwardRef<HTMLDivElement, InterviewSlotPickerProps>(({ slots, value, defaultValue = null, onValueChange, onConfirm, title = "Pick a time", className, ...props }, ref) => {
  const [v, setV] = useControllable<string | null>(value, defaultValue, onValueChange);
  const titleId = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const idx = slots.findIndex((s) => s.id === v);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const j = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % slots.length : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + slots.length) % slots.length : -1;
    if (j >= 0) {
      e.preventDefault();
      setV(slots[j].id);
      refs.current[j]?.focus();
    }
  };
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
      <strong id={titleId} className="text-sm">{title}</strong>
      <div role="radiogroup" aria-labelledby={titleId} className="mt-2 space-y-1.5">
        {slots.map((s, i) => (
          <button key={s.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={s.id === v} tabIndex={s.id === v || (idx === -1 && i === 0) ? 0 : -1} onClick={() => setV(s.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-11 w-full items-center justify-between rounded-xl border px-3 text-sm transition-colors", focusRing, s.id === v ? "border-primary bg-primary/10" : "border-border hover:bg-muted")}>
            <span className="font-medium">{s.day}</span>
            <span className="tabular-nums text-muted-foreground">{s.time}</span>
          </button>
        ))}
      </div>
      <button type="button" disabled={idx < 0} onClick={() => idx >= 0 && onConfirm?.(slots[idx])} className={cn(pillButton, "mt-3 w-full bg-foreground text-background disabled:opacity-40")}>Confirm</button>
    </div>
  );
});
InterviewSlotPicker.displayName = "InterviewSlotPicker";

export { InterviewSlotPicker };
