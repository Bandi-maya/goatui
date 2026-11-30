"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TariffBand = "off" | "standard" | "peak";

export interface TariffBandStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Band for each hour from midnight. Must have 24 entries. */
  bands: readonly TariffBand[];
  /** Current hour, 0 to 23. */
  now?: number;
  /** Price per kWh text for each band. */
  prices?: Partial<Record<TariffBand, string>>;
}

const MARK: Record<TariffBand, string> = { off: "O", standard: "S", peak: "P" };
const NAME: Record<TariffBand, string> = { off: "Off-peak", standard: "Standard", peak: "Peak" };
const hh = (h: number) => `${String(h % 24).padStart(2, "0")}:00`;

/** Electricity price bands across the day, one cell per hour. Each cell carries a letter, O for off-peak, S for standard and P for peak, with a heavier fill for peak. A sentence says what band it is now and when it next changes. */
const TariffBandStrip = React.forwardRef<HTMLDivElement, TariffBandStripProps>(({ bands, now, prices, className, ...props }, ref) => {
  let line = "";
  if (now !== undefined && bands.length === 24) { let n = 1; while (n < 24 && bands[(now + n) % 24] === bands[now]) n++; line = `Now ${NAME[bands[now]].toLowerCase()}. ${n >= 24 ? "No change today." : `Changes to ${NAME[bands[(now + n) % 24]].toLowerCase()} at ${hh(now + n)}.`}`; }
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Tariff today</p>
      <ol className="mt-2 grid grid-cols-12 gap-0.5 sm:grid-cols-[repeat(24,minmax(0,1fr))]">
        {bands.map((b, h) => (
          <li key={h} aria-label={`${hh(h)}: ${NAME[b]}`} className={cn("flex h-7 items-center justify-center rounded-sm border text-[10px] font-semibold leading-none", b === "peak" ? "border-foreground bg-foreground text-background" : b === "standard" ? "border-foreground text-foreground" : "border-border text-muted-foreground", now === h && "ring-2 ring-foreground ring-offset-1 ring-offset-card")}>{MARK[b]}</li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-muted-foreground">{(["off", "standard", "peak"] as TariffBand[]).map((b, i) => <span key={b}>{i > 0 && ", "}<span className="font-semibold text-foreground">{MARK[b]}</span> {NAME[b].toLowerCase()}{prices?.[b] ? ` ${prices[b]}` : ""}</span>)}.</p>
      {line && <p className="mt-1 text-sm font-semibold text-foreground" aria-live="polite">{line}</p>}
    </div>
  );
});
TariffBandStrip.displayName = "TariffBandStrip";

export { TariffBandStrip };
