"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Barcode, useDrag, useTilt } from "../lib/card-motion";

export interface MatchTicketProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  league: string;
  round: string;
  home: { name: string; short: string };
  away: { name: string; short: string };
  kickoff: string;
  venue: string;
  seat: string;
  /** Short seat code printed on the stub. */
  stubCode: string;
  torn?: boolean;
  defaultTorn?: boolean;
  onTornChange?: (torn: boolean) => void;
}

/** A ticket whose stub tears off when dragged right, or with Enter. */
const MatchTicket = React.forwardRef<HTMLDivElement, MatchTicketProps>(
  ({ league, round, home, away, kickoff, venue, seat, stubCode, torn, defaultTorn = false, onTornChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultTorn);
    const isTorn = torn ?? inner;
    const set = (v: boolean) => {
      if (torn === undefined) setInner(v);
      onTornChange?.(v);
    };
    const tilt = useTilt(6, 1.01);
    const drag = useDrag((x) => {
      if (x > 78) {
        set(true);
        return { x: 210, y: 26 };
      }
      return isTorn ? { x: 210, y: 26 } : { x: 0, y: 0 };
    });
    const { setTarget } = drag;
    React.useEffect(() => {
      setTarget(isTorn ? { x: 210, y: 26 } : { x: 0, y: 0 });
    }, [isTorn, setTarget]);
    const label = `Admit one ${stubCode}. ${isTorn ? "Stub torn off. Press Enter to reattach." : "Drag right to tear, or press Enter."}`;
    return (
      <div ref={ref} className={cn("w-full max-w-[640px]", className)} {...tilt.handlers} {...props}>
        <div className="relative flex overflow-visible rounded-xl" style={tilt.tiltStyle}>
          <div className="relative flex-1 overflow-hidden rounded-xl border border-border bg-card p-5 text-card-foreground shadow-md">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span>{league}</span>
              <span>{round}</span>
            </div>
            <div className="my-4 flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-col items-center gap-1.5">
                <i className="grid size-11 place-items-center rounded-full bg-primary text-xs font-bold not-italic text-primary-foreground">{home.short}</i>
                <strong className="truncate text-sm">{home.name}</strong>
              </div>
              <span className="text-sm text-muted-foreground">v</span>
              <div className="flex min-w-0 flex-col items-center gap-1.5">
                <i className="grid size-11 place-items-center rounded-full bg-secondary text-xs font-bold not-italic text-secondary-foreground">{away.short}</i>
                <strong className="truncate text-sm">{away.name}</strong>
              </div>
            </div>
            <dl className="grid gap-1 text-xs">
              <div><dt className="inline text-muted-foreground">Date </dt><dd className="inline font-semibold">{kickoff}</dd></div>
              <div><dt className="inline text-muted-foreground">Venue </dt><dd className="inline font-semibold">{venue}</dd></div>
              <div><dt className="inline text-muted-foreground">Seat </dt><dd className="inline font-semibold">{seat}</dd></div>
            </dl>
            <i aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={tilt.glareStyle} />
          </div>
          <div
            role="button"
            tabIndex={0}
            aria-label={label}
            data-torn={isTorn}
            className={cn(
              "flex min-h-11 w-24 touch-none select-none flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-secondary p-3 text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              drag.held ? "cursor-grabbing shadow-lg" : "cursor-grab"
            )}
            style={{ transform: `translate(${drag.x.toFixed(1)}px, ${drag.y.toFixed(1)}px) rotate(${drag.rot.toFixed(2)}deg)` }}
            onClick={() => {
              if (!drag.moved.current && isTorn) set(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                set(!isTorn);
              } else drag.dragProps.onKeyDown(e);
            }}
            onPointerDown={drag.dragProps.onPointerDown}
            onPointerMove={drag.dragProps.onPointerMove}
            onPointerUp={drag.dragProps.onPointerUp}
            onPointerCancel={drag.dragProps.onPointerCancel}
          >
            <span className="text-[9px] font-bold uppercase tracking-[0.14em]">Admit one</span>
            <Barcode seed={stubCode.length * 131 + 7} className="h-10 scale-75 text-foreground" />
            <span className="text-[11px] font-semibold">{stubCode}</span>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground" aria-live="polite">
          {isTorn ? "Stub torn. Tap it to reattach." : "Drag the stub to tear it off."}
        </p>
      </div>
    );
  }
);
MatchTicket.displayName = "MatchTicket";

export { MatchTicket };
