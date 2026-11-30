"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CommuteMode { id: string; label: string; /** kg CO2e per km. */ kgPerKm: number }
export interface CommuteModeRowProps {
  modes: readonly CommuteMode[];
  distanceKm: number;
  /** Mode the savings are measured against. Defaults to the highest-emitting one. */
  baselineId?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  className?: string;
}

/** Pick how you travel. Each mode shows its CO2e for the trip and, against the baseline, "saves X kg" or "baseline". Radio group with arrow keys. */
function CommuteModeRow({ modes, distanceKm, baselineId, value, defaultValue, onValueChange, className }: CommuteModeRowProps) {
  const base = modes.find((m) => m.id === baselineId) ?? [...modes].sort((a, b) => b.kgPerKm - a.kgPerKm)[0];
  const [inner, setInner] = React.useState(defaultValue);
  const cur = value ?? inner;
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number) => { const m = modes[i]; if (value === undefined) setInner(m.id); onValueChange?.(m.id); refs.current[i]?.focus(); };
  const kg = (m: CommuteMode) => Math.round(m.kgPerKm * distanceKm * 100) / 100;
  const sel = modes.findIndex((m) => m.id === cur);
  return (
    <div role="radiogroup" aria-label={`Commute mode for ${distanceKm} km`} className={cn("grid w-full max-w-lg gap-2", className)} style={{ gridTemplateColumns: `repeat(${modes.length}, minmax(0, 1fr))` }}>
      {modes.map((m, i) => {
        const saved = base ? Math.round((kg(base) - kg(m)) * 100) / 100 : 0;
        return (
          <button key={m.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={m.id === cur} tabIndex={m.id === cur || (sel < 0 && i === 0) ? 0 : -1} onClick={() => pick(i)}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick((i + 1) % modes.length); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick((i - 1 + modes.length) % modes.length); } }}
            className={cn("min-h-11 rounded-2xl border p-3 text-left transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", m.id === cur ? "border-primary bg-card" : "border-border bg-card hover:bg-muted")}>
            <span className="block text-sm font-semibold text-foreground">{m.label}</span>
            <span className="block text-xs tabular-nums text-muted-foreground">{kg(m)} kg CO2e</span>
            <span className={cn("block text-xs font-medium", saved > 0 ? "text-success" : "text-muted-foreground")}>{m.id === base?.id ? "Baseline" : saved > 0 ? `Saves ${saved} kg` : saved < 0 ? `${-saved} kg more` : "Same as baseline"}</span>
          </button>
        );
      })}
    </div>
  );
}

export { CommuteModeRow };
