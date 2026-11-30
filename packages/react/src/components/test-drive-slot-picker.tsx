"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, pillButton, useControllable } from "../lib/mkt-utils";

export interface TestDriveSlot {
  id: string;
  day: string;
  time: string;
  taken?: boolean;
}

export interface TestDriveSlotPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  slots: readonly TestDriveSlot[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  onConfirm?: (slot: TestDriveSlot) => void;
}

/** Test drive slots as native radio inputs, so arrow keys work. Taken slots are disabled and labelled. */
const TestDriveSlotPicker = React.forwardRef<HTMLDivElement, TestDriveSlotPickerProps>(({ slots, value, defaultValue = null, onValueChange, onConfirm, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, onValueChange);
  const name = React.useId();
  const picked = slots.find((s) => s.id === sel && !s.taken);
  return (
    <fieldset ref={ref as React.Ref<HTMLFieldSetElement>} className={cn(cardShell, "max-w-[360px]", className)} {...(props as React.HTMLAttributes<HTMLFieldSetElement>)}>
      <legend className="px-1 text-sm font-bold">Book a test drive</legend>
      <div className="mt-1 space-y-1">
        {slots.map((s) => (
          <label key={s.id} className={cn("flex min-h-11 items-center gap-3 rounded-xl px-2 text-sm", s.taken ? "opacity-50" : "cursor-pointer")}>
            <input type="radio" name={name} value={s.id} disabled={s.taken} checked={sel === s.id} onChange={() => setSel(s.id)} className={cn("size-4 accent-primary", focusRing)} />
            <span className="flex-1">{s.day}, {s.time}</span>{s.taken ? <span className="text-xs">Taken</span> : null}
          </label>
        ))}
      </div>
      <button type="button" disabled={!picked} onClick={() => picked && onConfirm?.(picked)} className={cn(pillButton, "mt-3 w-full bg-primary text-primary-foreground disabled:opacity-50")}>Confirm slot</button>
    </fieldset>
  );
});
TestDriveSlotPicker.displayName = "TestDriveSlotPicker";

export { TestDriveSlotPicker };
