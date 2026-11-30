"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Barcode, useFlip, useTilt } from "../lib/card-motion";

export interface BoardingPassStop {
  code: string;
  city: string;
  time: string;
}

export interface BoardingPassProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  airline: string;
  travelClass?: string;
  from: BoardingPassStop;
  to: BoardingPassStop;
  passenger: string;
  flight: string;
  date: string;
  seat: string;
  gate?: string;
  group?: string;
  /** Text shown on the left of the stub, for example the boarding close time. */
  stubNote?: string;
  /** String encoded on the back as a decorative barcode caption. */
  barcodeText?: string;
  /** Controlled flip state (true shows the barcode side). */
  flipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
}

const btn =
  "inline-flex min-h-11 items-center rounded-lg bg-foreground px-4 text-xs font-semibold text-background transition-opacity hover:opacity-90 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="flex flex-col gap-0.5 text-[13px] font-semibold leading-tight text-card-foreground">
      <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
      {children}
    </span>
  );
}

/** A boarding pass that tilts with the pointer and flips to a barcode side. */
const BoardingPass = React.forwardRef<HTMLDivElement, BoardingPassProps>(
  (
    { airline, travelClass, from, to, passenger, flight, date, seat, gate, group, stubNote, barcodeText, flipped, onFlippedChange, className, ...props },
    ref
  ) => {
    const flip = useFlip(flipped, onFlippedChange);
    const tilt = useTilt(4, 1.008);
    const face = "rounded-2xl border border-border bg-card text-card-foreground [backface-visibility:hidden]";
    return (
      <div ref={ref} className={cn("w-full max-w-[680px]", className)} {...tilt.handlers} {...props}>
        <div className="relative rounded-2xl shadow-lg" style={tilt.tiltStyle}>
          <div className="relative w-full [transform-style:preserve-3d]" style={{ transform: `rotateY(${flip.ry.toFixed(2)}deg)` }}>
            <div className={cn(face, "overflow-hidden")} aria-hidden={flip.flipped || undefined} inert={flip.flipped || undefined}>
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <span className="text-[15px] font-bold text-primary">{airline}</span>
                {travelClass ? (
                  <span className="rounded border border-border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{travelClass}</span>
                ) : null}
              </div>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-6 pb-4 pt-5">
                <div className="flex flex-col gap-1">
                  <strong className="text-3xl font-extrabold leading-none tracking-wide">{from.code}</strong>
                  <span className="text-xs text-muted-foreground">{from.city}</span>
                  <time className="mt-1 text-[15px] font-semibold tabular-nums text-primary">{from.time}</time>
                </div>
                <div aria-hidden="true" className="h-0 w-20 border-t-2 border-dashed border-border sm:w-28" />
                <div className="flex flex-col items-end gap-1 text-right">
                  <strong className="text-3xl font-extrabold leading-none tracking-wide">{to.code}</strong>
                  <span className="text-xs text-muted-foreground">{to.city}</span>
                  <time className="mt-1 text-[15px] font-semibold tabular-nums text-primary">{to.time}</time>
                </div>
              </div>
              <div className="flex flex-wrap justify-between gap-x-4 gap-y-3 border-t border-border px-6 py-3.5">
                <Meta label="Passenger">{passenger}</Meta>
                <Meta label="Flight">{flight}</Meta>
                <Meta label="Date">{date}</Meta>
                <Meta label="Seat">
                  <b className="text-primary">{seat}</b>
                </Meta>
                {gate ? <Meta label="Gate">{gate}</Meta> : null}
                {group ? <Meta label="Group">{group}</Meta> : null}
              </div>
              <div aria-hidden="true" className="border-t-2 border-dashed border-border" />
              <div className="flex items-center justify-between gap-3 px-5 py-2 text-xs text-muted-foreground">
                <span>{stubNote}</span>
                <button type="button" className={btn} onClick={flip.toggle} aria-pressed={flip.flipped} tabIndex={flip.flipped ? -1 : 0}>
                  Show barcode
                </button>
              </div>
            </div>
            <div
              className={cn(face, "absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 [transform:rotateY(180deg)]")}
              aria-hidden={!flip.flipped || undefined}
              inert={!flip.flipped || undefined}
            >
              <Barcode seed={flight.length * 97 + seat.length} className="text-foreground" />
              <span className="text-[11px] tracking-[0.18em] text-muted-foreground">{barcodeText ?? `${passenger} ${flight} ${from.code}${to.code} ${seat}`.toUpperCase()}</span>
              <button type="button" className={btn} onClick={() => flip.set(false)}>
                Back to pass
              </button>
            </div>
          </div>
          <i aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl mix-blend-soft-light" style={tilt.glareStyle} />
        </div>
      </div>
    );
  }
);
BoardingPass.displayName = "BoardingPass";

export { BoardingPass };
