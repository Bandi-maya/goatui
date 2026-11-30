"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearProgramme {
  id: string;
  /** Programme name, for example Restaurant. */
  name: string;
  /** Note, for example Focuses on the voice in front. */
  note?: string;
}

export interface HearProgrammeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Programmes stored on the aid. */
  programmes: HearProgramme[];
  /** Controlled selected programme id. */
  selected?: string;
  /** Initial selected programme id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the programme id when the choice changes. */
  onSelectedChange?: (id: string) => void;
  /** Lowest volume step. Defaults to 1. */
  minVolume?: number;
  /** Highest volume step. Defaults to 5. */
  maxVolume?: number;
  /** Controlled volume step. */
  volume?: number;
  /** Initial volume step when uncontrolled. Defaults to 3. */
  defaultVolume?: number;
  /** Called with the volume step when it changes. */
  onVolumeSet?: (n: number) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};
const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};

/** A programme setting row. A radio group of the programmes stored on the aid, each with a note, and a volume stepper with one dot per step. A line writes the programme number, name and volume (Programme 2 of 4, Restaurant, volume 3 of 5). Arrow keys move the programme. Settings are props, nothing is adjusted on a device. */
const HearProgrammeRow = React.forwardRef<HTMLDivElement, HearProgrammeRowProps>(({ programmes, selected, defaultSelected, onSelectedChange, minVolume = 1, maxVolume = 5, volume, defaultVolume = 3, onVolumeSet, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(programmes.map((p) => p.id), selected, defaultSelected, onSelectedChange);
  const [v, setV] = useCount(volume, defaultVolume, minVolume, maxVolume, onVolumeSet);
  const idx = programmes.findIndex((p) => p.id === cur);
  const steps = Array.from({ length: maxVolume - minVolume + 1 }, (_, i) => minVolume + i);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Programme" className="flex flex-col gap-2">
        {programmes.map((p, i) => { const on = p.id === cur; return (
          <button key={p.id} type="button" role="radio" aria-checked={on} data-id={p.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(p.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{p.name}</span>{p.note && <span className="block text-xs text-muted-foreground">{p.note}</span>}</span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 rounded-md border-2 border-border bg-card p-3">
        <p className="text-sm font-semibold text-foreground">Volume</p>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Quieter" disabled={v <= minVolume} onClick={() => setV(v - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button>
          <span aria-hidden className="flex items-center gap-1">{steps.map((s) => <span key={s} className={cn("block h-2 w-2 rounded-full border-2 border-foreground", s <= v ? "bg-foreground" : "bg-card")} />)}</span>
          <button type="button" aria-label="Louder" disabled={v >= maxVolume} onClick={() => setV(v + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button>
        </div>
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{idx >= 0 ? `Programme ${idx + 1} of ${programmes.length}, ${programmes[idx].name}, volume ${v - minVolume + 1} of ${steps.length}` : "Pick a programme"}</p>
    </div>
  );
});
HearProgrammeRow.displayName = "HearProgrammeRow";

export { HearProgrammeRow };
