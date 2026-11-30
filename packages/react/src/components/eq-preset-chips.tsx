"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EqPreset { id: string; label: string; /** Five band levels from 0 to 4. */ bands: readonly [number, number, number, number, number] }

export interface EqPresetChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  presets: readonly EqPreset[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Equalizer preset chips. Each chip holds a five bar sketch of its curve and its name. One is chosen at a time, shown with a tick and a filled chip. Arrow keys move between chips. */
const EqPresetChips = React.forwardRef<HTMLDivElement, EqPresetChipsProps>(({ presets, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? presets[0]?.id), cur = value ?? inner;
  const pick = (id: string) => { setInner(id); onValueChange?.(id); };
  return (
    <div ref={ref} role="radiogroup" aria-label="Equalizer preset" className={cn("flex w-full max-w-md flex-wrap gap-2", className)} {...props}>
      {presets.map((p, i) => { const on = cur === p.id; return (
        <button key={p.id} type="button" role="radio" aria-checked={on} tabIndex={on || (!cur && i === 0) ? 0 : -1} onClick={() => pick(p.id)} onKeyDown={(e) => { const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (!d) return; e.preventDefault(); const n = presets[(i + d + presets.length) % presets.length]; pick(n.id); (e.currentTarget.parentElement?.children[(i + d + presets.length) % presets.length] as HTMLElement | undefined)?.focus(); }} className={cn("flex min-h-12 items-center gap-2 rounded-md border-2 border-foreground px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", on ? "bg-foreground text-background" : "text-foreground")}>
          <span aria-hidden className="flex h-6 items-end gap-0.5">{p.bands.map((b, j) => <span key={j} className="w-1 rounded-sm bg-current" style={{ height: 4 + b * 5 }} />)}</span>
          <span className="text-sm font-semibold">{on && <svg aria-hidden viewBox="0 0 20 20" className="mr-1 inline h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{p.label}</span>
        </button>); })}
    </div>
  );
});
EqPresetChips.displayName = "EqPresetChips";

export { EqPresetChips };
