"use client";
import * as React from "react";
import { MobileBottomSheet, type MobileBottomSheetProps } from "./mobile-bottom-sheet";
import { cn } from "../lib/utils";

export interface PickerOption {
  value: string;
  label: string;
  description?: string;
}

export interface PickerSheetProps extends Omit<MobileBottomSheetProps, "children" | "snapPoints"> {
  options: PickerOption[];
  value?: string;
  onValueChange: (value: string) => void;
}

/** Bottom sheet with a single-choice list (radiogroup). Choosing an option closes the sheet. */
const PickerSheet = React.forwardRef<HTMLDivElement, PickerSheetProps>(({ options, value, onValueChange, onOpenChange, ...props }, ref) => {
  const btns = React.useRef<Array<HTMLButtonElement | null>>([]);
  const idx = Math.max(0, options.findIndex((o) => o.value === value));
  const go = (n: number) => {
    const k = (n + options.length) % options.length;
    onValueChange(options[k].value);
    btns.current[k]?.focus();
  };
  return (
    <MobileBottomSheet ref={ref} snapPoints={[60]} onOpenChange={onOpenChange} {...props}>
      <div role="radiogroup" aria-label={props.title} className="grid gap-1" onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
      }}>
        {options.map((o, i) => (
          <button key={o.value} ref={(el) => { btns.current[i] = el; }} type="button" role="radio" aria-checked={o.value === value} tabIndex={o.value === value || (value === undefined && i === 0) ? 0 : -1} onClick={() => { onValueChange(o.value); onOpenChange(false); }} className={cn("flex items-center justify-between rounded-lg px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", o.value === value ? "bg-muted" : "hover:bg-muted/60")}>
            <span><span className="block font-medium">{o.label}</span>{o.description ? <span className="block text-xs text-muted-foreground">{o.description}</span> : null}</span>
            {o.value === value ? <span aria-hidden className="text-primary">✓</span> : null}
          </button>
        ))}
      </div>
    </MobileBottomSheet>
  );
});
PickerSheet.displayName = "PickerSheet";
export { PickerSheet };
