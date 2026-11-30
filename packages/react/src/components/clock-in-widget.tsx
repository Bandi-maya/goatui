"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card } from "../lib/status-kit";

export type ClockState = "out" | "in" | "break";
export interface ClockInWidgetProps {
  state?: ClockState;
  defaultState?: ClockState;
  onStateChange?: (state: ClockState) => void;
  /** Clock source in ms, for tests and servers. Default Date.now. */
  now?: () => number;
  className?: string;
}

export function formatElapsed(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

const words: Record<ClockState, string> = { out: "Clocked out", in: "Working", break: "On break" };
const btn = "min-h-11 flex-1 rounded-xl px-4 text-sm font-medium transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";

/** Clock in, break and clock out. Working time excludes breaks and updates once a second. */
function ClockInWidget({ state, defaultState = "out", onStateChange, now = Date.now, className }: ClockInWidgetProps) {
  const [inner, setInner] = React.useState(defaultState);
  const cur = state ?? inner;
  const acc = React.useRef(0);
  const since = React.useRef<number | null>(null);
  const [, tick] = React.useState(0);
  React.useEffect(() => { if (cur !== "in") return; const id = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(id); }, [cur]);
  const go = (next: ClockState) => {
    const t = now();
    if (cur === "in" && since.current !== null) acc.current += t - since.current;
    since.current = next === "in" ? t : null;
    if (next === "out" && cur !== "out") acc.current = acc.current;
    if (state === undefined) setInner(next);
    onStateChange?.(next);
  };
  const shown = acc.current + (cur === "in" && since.current !== null ? now() - since.current : 0);
  return (
    <section aria-label="Time clock" className={cn(card, "w-full max-w-xs text-center", className)}>
      <p role="status" className="text-sm font-medium text-muted-foreground">{words[cur]}</p>
      <p className="my-2 text-4xl font-semibold tabular-nums text-foreground" aria-label={`Worked ${formatElapsed(shown)}`}>{formatElapsed(shown)}</p>
      <div className="flex gap-2">
        {cur === "out" && <button type="button" className={cn(btn, "bg-primary text-primary-foreground")} onClick={() => { acc.current = 0; go("in"); }}>Clock in</button>}
        {cur === "in" && <><button type="button" className={cn(btn, "border border-border text-foreground hover:bg-muted")} onClick={() => go("break")}>Start break</button><button type="button" className={cn(btn, "bg-primary text-primary-foreground")} onClick={() => go("out")}>Clock out</button></>}
        {cur === "break" && <><button type="button" className={cn(btn, "bg-primary text-primary-foreground")} onClick={() => go("in")}>End break</button><button type="button" className={cn(btn, "border border-border text-foreground hover:bg-muted")} onClick={() => go("out")}>Clock out</button></>}
      </div>
    </section>
  );
}

export { ClockInWidget };
