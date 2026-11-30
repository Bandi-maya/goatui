"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandStem {
  id: string;
  /** Flower as written. */
  name: string;
  /** Colour in words, for example blush. */
  colour: string;
}

export interface GarlandPaletteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Colours the couple listed, in words. */
  palette: string[];
  /** Stems chosen with their colours in words. */
  stems: GarlandStem[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A palette match row. Each stem with its colour in words and a tick when the colour is on the couple's list or a dashed outline and a cross when it is not, with the list shown, and a line counting them (2 of 3 stems in the palette). Colours are words from props, nothing is advised. */
const GarlandPaletteRow = React.forwardRef<HTMLDivElement, GarlandPaletteRowProps>(({ palette, stems, className, ...props }, ref) => {
  const inList = (c: string) => palette.some((p) => p.toLowerCase() === c.toLowerCase());
  const n = stems.filter((s) => inList(s.colour)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-xs text-muted-foreground">Palette: {palette.join(", ")}</p>
      <ul className="mt-1 flex flex-col gap-1">
        {stems.map((s) => { const ok = inList(s.colour); return <li key={s.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", ok ? "border-foreground" : "border-dashed border-border text-muted-foreground")}><span className="text-sm font-semibold">{s.name}</span><span className="inline-flex items-center gap-1 font-semibold">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{s.colour}</span></li>; })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(stems.length, "stem")} in the palette</p>
    </div>
  );
});
GarlandPaletteRow.displayName = "GarlandPaletteRow";

export { GarlandPaletteRow };
