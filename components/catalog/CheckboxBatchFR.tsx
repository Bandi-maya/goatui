"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.23, 1, 0.32, 1] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

function Stage({ children, hint, top }: { children: React.ReactNode; hint: string; top?: boolean }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className={"relative flex flex-1 justify-center rounded-lg border border-dashed border-border bg-muted/30 p-3 " + (top ? "items-start pt-6" : "items-center")}>
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}
const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* Checkbox batch FR. Closest existing noted on each. */

/* 1. Dot-matrix checkbox: nine dots slide into a check shape. Closest: DrawnCheckbox. */
export function DotMatrixCheck() {
  const [on, setOn] = useState(false);
  const grid = Array.from({ length: 9 }, (_, i) => [i % 3, Math.floor(i / 3)]);
  const check: [number, number][] = [[0, 1.1], [0.5, 1.6], [1, 2.1], [1.5, 1.2], [2, 0.3], [1, 1], [1, 1], [1, 1], [1, 1]];
  return (
    <Stage hint="Nine dots regroup into a tick. Space or Enter also works.">
      <button type="button" role="checkbox" aria-checked={on} onClick={() => setOn((v) => !v)} className={"flex min-h-11 items-center gap-4 rounded-xl px-2 text-left transition-transform duration-100 active:scale-[0.97] " + RING}>
        <span className={"relative h-11 w-11 shrink-0 rounded-xl border transition-colors duration-200 " + (on ? "border-foreground bg-foreground" : "border-border bg-background")}>
          {grid.map(([x, y], i) => {
            const t = on ? check[i] : [x, y];
            return <motion.span key={i} className={"absolute h-1.5 w-1.5 rounded-full " + (on ? "bg-background" : "bg-muted-foreground/60")} animate={{ left: on ? 6 + t[0] * 13 : 7 + t[0] * 11, top: on ? 6 + (t[1] - 0.3) * 13 + 3 : 7 + t[1] * 11, opacity: on && i > 4 ? 0 : 1, scale: on ? 1.1 : 1 }} transition={{ duration: 0.28, ease: EASE, delay: i * 0.012 }} />;
          })}
        </span>
        <span className="text-sm font-medium text-foreground">Send me the final gallery</span>
      </button>
    </Stage>
  );
}

/* 2. Swipe to tick: drag a row right past the threshold to complete it. Closest: StrikeTodo. */
export function SwipeTick() {
  const [done, setDone] = useState<boolean[]>([false, false, false]);
  const names = ["Call the venue", "Back up the cards", "Send the invoice"];
  return (
    <Stage hint="Drag a row right to tick it. Tap the tick to undo.">
      <div className="flex w-full max-w-[320px] flex-col gap-2">
        {names.map((n, i) => (
          <div key={n} className="relative overflow-hidden rounded-xl bg-foreground">
            <span className="absolute inset-y-0 left-4 grid place-items-center text-sm font-medium text-background">Done</span>
            <motion.div drag="x" dragConstraints={{ left: 0, right: 140 }} dragElastic={0.05} dragSnapToOrigin onDragEnd={(_, info) => { if (info.offset.x > 90) setDone((d) => d.map((v, k) => (k === i ? !v : v))); }} className="relative flex min-h-12 touch-pan-y items-center justify-between gap-3 rounded-xl border border-border bg-background px-3" whileTap={{ scale: 0.99 }}>
              <span className={"text-sm transition-colors " + (done[i] ? "text-muted-foreground line-through" : "text-foreground")}>{n}</span>
              <button type="button" role="checkbox" aria-checked={done[i]} aria-label={n} onClick={() => setDone((d) => d.map((v, k) => (k === i ? !v : v)))} className={"grid h-11 w-11 place-items-center rounded-full " + RING}>
                <span className={"grid h-6 w-6 place-items-center rounded-full border text-[11px] transition-colors " + (done[i] ? "border-foreground bg-foreground text-background" : "border-border")}>{done[i] ? "✓" : ""}</span>
              </button>
            </motion.div>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* 3. Seat picker: a grid of checkboxes with a hard limit of three. Closest: ChipCheckGroup. */
export function SeatPicker() {
  const [sel, setSel] = useState<number[]>([]);
  const taken = [2, 3, 9, 14];
  const max = 3;
  const toggle = (n: number) => setSel((s) => (s.includes(n) ? s.filter((x) => x !== n) : s.length < max ? [...s, n] : s));
  return (
    <Stage hint="Pick up to three seats. Taken seats are disabled.">
      <div className="flex flex-col items-center gap-3">
        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: 20 }, (_, i) => i).map((n) => {
            const t = taken.includes(n), on = sel.includes(n), lock = !on && sel.length >= max;
            return (
              <button key={n} type="button" role="checkbox" aria-checked={on} aria-label={`Seat ${n + 1}`} disabled={t || lock} onClick={() => toggle(n)} className={"grid h-11 w-11 place-items-center rounded-xl text-xs font-medium transition-[transform,background-color] duration-100 active:scale-[0.97] disabled:cursor-not-allowed " + RING + " " + (on ? "bg-foreground text-background" : t ? "bg-muted text-muted-foreground/40" : lock ? "border border-border text-muted-foreground/50" : "border border-border text-foreground hover:bg-muted")}>{n + 1}</button>
            );
          })}
        </div>
        <p className="text-sm text-foreground" aria-live="polite">{sel.length ? `Seats ${[...sel].sort((a, b) => a - b).map((n) => n + 1).join(", ")}` : "No seats yet"} <span className="text-muted-foreground">({sel.length}/{max})</span></p>
      </div>
    </Stage>
  );
}
