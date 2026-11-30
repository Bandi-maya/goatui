"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkStyle { color: string; width: number }
export interface InkStylePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Colors as CSS values, with a name for assistive tech. */
  colors?: { name: string; value: string }[];
  widths?: number[];
  value?: InkStyle;
  defaultValue?: InkStyle;
  onValueChange?: (style: InkStyle) => void;
}

const palette = [{ name: "Black", value: "#171717" }, { name: "Red", value: "#ef4444" }, { name: "Orange", value: "#f97316" }, { name: "Yellow", value: "#eab308" }, { name: "Green", value: "#22c55e" }, { name: "Teal", value: "#14b8a6" }, { name: "Blue", value: "#3b82f6" }, { name: "Gray", value: "#9ca3af" }];

/** Pen color and stroke width in one panel. Colors are round swatches, widths are drawn line previews in the chosen color, and a live sample shows the result. */
const InkStylePicker = React.forwardRef<HTMLDivElement, InkStylePickerProps>(({ colors = palette, widths = [2, 4, 8, 14], value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<InkStyle>(defaultValue ?? { color: colors[0].value, width: widths[1] ?? widths[0] });
  const v = value ?? inner;
  const set = (p: Partial<InkStyle>) => { const n = { ...v, ...p }; if (value === undefined) setInner(n); onValueChange?.(n); };
  const name = colors.find((c) => c.value === v.color)?.name ?? "Custom";
  return (
    <div ref={ref} className={cn("w-72 max-w-full rounded-2xl border border-border bg-card p-3", className)} {...props}>
      <div role="radiogroup" aria-label="Color" className="flex flex-wrap gap-1">
        {colors.map((c) => <button key={c.value} type="button" role="radio" aria-checked={v.color === c.value} aria-label={c.name} onClick={() => set({ color: c.value })} className={cn("inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", v.color === c.value && "bg-muted")}><span aria-hidden className={cn("h-7 w-7 rounded-full border border-black/10", v.color === c.value && "ring-2 ring-foreground ring-offset-2 ring-offset-card")} style={{ background: c.value }} /></button>)}
      </div>
      <div role="radiogroup" aria-label="Stroke width" className="mt-2 flex gap-1">
        {widths.map((w) => <button key={w} type="button" role="radio" aria-checked={v.width === w} aria-label={w + " pixels"} onClick={() => set({ width: w })} className={cn("inline-flex h-11 min-w-0 flex-1 items-center justify-center rounded-full border transition-[background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", v.width === w ? "border-transparent bg-muted" : "border-border")}><span aria-hidden className="block w-8 rounded-full" style={{ height: w, background: v.color }} /></button>)}
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-2xl bg-muted/60 px-3 py-2"><svg viewBox="0 0 120 24" className="h-6 min-w-0 flex-1" aria-hidden><path d="M4 16c14-14 22 8 36-2s20-10 34 0 22 6 42-6" fill="none" stroke={v.color} strokeWidth={v.width} strokeLinecap="round" /></svg><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{name}, {v.width}px</span></div>
    </div>
  );
});
InkStylePicker.displayName = "InkStylePicker";
export { InkStylePicker };
