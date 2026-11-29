"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

/* Checkbox batch FQ. Five different selection patterns, all real state.   */
/* Theme variables only, 44px hit areas, no purple.                         */

const EASE = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30 p-3">
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

function Box({ on, mixed, size = 22 }: { on: boolean; mixed?: boolean; size?: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={
        "grid shrink-0 place-items-center rounded-md border transition-colors duration-150 " +
        (on || mixed ? "border-foreground bg-foreground text-background" : "border-border bg-background")
      }
    >
      {on && (
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 6.5l2.5 2.5 4.5-5.5" />
        </svg>
      )}
      {!on && mixed && <span className="h-0.5 w-2.5 rounded bg-background" />}
    </span>
  );
}

/* 1. Ring checklist: every tick fills a progress ring around the counter. Closest existing: StrikeTodo. */
export function RingChecklist() {
  const items = ["Pack lenses", "Charge batteries", "Format cards", "Confirm location", "Print shot list"];
  const [done, setDone] = useState<boolean[]>([true, false, false, false, false]);
  const n = done.filter(Boolean).length;
  const R = 34, C = 2 * Math.PI * R;
  return (
    <Stage hint="Tick items: the ring and counter follow.">
      <div className="flex w-full max-w-[340px] flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative mx-auto grid h-[88px] w-[88px] shrink-0 place-items-center">
          <svg width="88" height="88" viewBox="0 0 88 88" className="-rotate-90" aria-hidden>
            <circle cx="44" cy="44" r={R} fill="none" strokeWidth="7" className="stroke-border" />
            <motion.circle cx="44" cy="44" r={R} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-foreground" strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - n / items.length) }} transition={{ duration: 0.45, ease: EASE }} />
          </svg>
          <span className="absolute text-lg font-semibold tabular-nums text-foreground">{n}/{items.length}</span>
        </div>
        <ul className="flex flex-1 flex-col">
          {items.map((t, i) => (
            <li key={t}>
              <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 text-sm text-foreground active:scale-[0.98] transition-transform duration-100">
                <input type="checkbox" className="peer sr-only" checked={done[i]} onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} />
                <span className="rounded-md peer-focus-visible:ring-2 peer-focus-visible:ring-foreground peer-focus-visible:ring-offset-2"><Box on={done[i]} /></span>
                <span className={done[i] ? "text-muted-foreground" : ""}>{t}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/* 2. Range-select list: click, then shift-click (or "Select range") picks everything between. Closest: IndeterminateTree. */
export function RangeSelectList() {
  const rows = ["IMG_2041.jpg", "IMG_2042.jpg", "IMG_2043.jpg", "IMG_2044.jpg", "IMG_2045.jpg", "IMG_2046.jpg"];
  const [sel, setSel] = useState<Set<number>>(new Set());
  const anchor = useRef<number | null>(null);
  const click = (i: number, shift: boolean) => {
    setSel((s) => {
      const next = new Set(s);
      if (shift && anchor.current !== null) {
        const [a, b] = [Math.min(anchor.current, i), Math.max(anchor.current, i)];
        for (let k = a; k <= b; k++) next.add(k);
      } else {
        if (next.has(i)) next.delete(i); else next.add(i);
        anchor.current = i;
      }
      return next;
    });
  };
  const all = sel.size === rows.length, some = sel.size > 0 && !all;
  return (
    <Stage hint="Tick one, then shift-click another to select the range.">
      <div className="w-full max-w-[320px] overflow-hidden rounded-xl border border-border bg-background">
        <button type="button" onClick={() => setSel(all ? new Set() : new Set(rows.map((_, i) => i)))} className="flex min-h-11 w-full items-center gap-3 border-b border-border px-3 text-left text-sm font-medium text-foreground">
          <Box on={all} mixed={some} />
          <span>{sel.size ? `${sel.size} selected` : "Select all"}</span>
        </button>
        {rows.map((r, i) => (
          <button key={r} type="button" role="checkbox" aria-checked={sel.has(i)} onClick={(e) => click(i, e.shiftKey)} className={"flex min-h-11 w-full items-center gap-3 px-3 text-left text-sm transition-colors duration-100 " + (sel.has(i) ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50")}>
            <Box on={sel.has(i)} />
            <span className="truncate">{r}</span>
          </button>
        ))}
      </div>
    </Stage>
  );
}

/* 3. Permission grid: row and column headers toggle whole lines. Closest: CardCheckbox. */
export function PermissionGrid() {
  const rowsL = ["Gallery", "Invoices", "Contracts"];
  const cols = ["View", "Edit", "Share"];
  const [g, setG] = useState<boolean[][]>([[true, false, false], [true, true, false], [false, false, false]]);
  const flipRow = (r: number) => setG((m) => { const on = m[r].every(Boolean); return m.map((row, i) => (i === r ? row.map(() => !on) : row)); });
  const flipCol = (c: number) => setG((m) => { const on = m.every((row) => row[c]); return m.map((row) => row.map((v, j) => (j === c ? !on : v))); });
  const cell = (r: number, c: number) => setG((m) => m.map((row, i) => (i === r ? row.map((v, j) => (j === c ? !v : v)) : row)));
  return (
    <Stage hint="Headers flip a whole row or column.">
      <div className="grid w-full max-w-[330px] grid-cols-[1fr_repeat(3,44px)] items-center gap-y-1 text-sm">
        <span />
        {cols.map((c, ci) => (
          <button key={c} type="button" onClick={() => flipCol(ci)} className="h-11 text-[11px] font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground">{c}</button>
        ))}
        {rowsL.map((r, ri) => (
          <React.Fragment key={r}>
            <button type="button" onClick={() => flipRow(ri)} className="flex h-11 items-center text-left font-medium text-foreground">{r}</button>
            {cols.map((c, ci) => (
              <button key={c} type="button" role="checkbox" aria-checked={g[ri][ci]} aria-label={`${r} ${c}`} onClick={() => cell(ri, ci)} className="grid h-11 w-11 place-items-center active:scale-90 transition-transform duration-100">
                <Box on={g[ri][ci]} />
              </button>
            ))}
          </React.Fragment>
        ))}
      </div>
    </Stage>
  );
}

/* 4. Plate builder: ticked options drop into a plate with a running total. Closest: ChipCheckGroup. */
export function PlateBuilder() {
  const opts: [string, number][] = [["Prints 8x10", 12], ["Digital set", 30], ["Album", 45], ["Retouching", 18]];
  const [on, setOn] = useState<Record<string, boolean>>({ "Digital set": true });
  const total = opts.reduce((a, [k, p]) => a + (on[k] ? p : 0), 0);
  return (
    <Stage hint="The total follows what you tick.">
      <div className="flex w-full max-w-[340px] flex-col gap-3">
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
          {opts.map(([k, p]) => (
            <button key={k} type="button" role="checkbox" aria-checked={!!on[k]} onClick={() => setOn((s) => ({ ...s, [k]: !s[k] }))} className={"flex min-h-11 items-center gap-2 rounded-lg border px-3 text-left text-sm transition-colors duration-150 active:scale-[0.97] " + (on[k] ? "border-foreground bg-muted text-foreground" : "border-border text-muted-foreground")}>
              <Box on={!!on[k]} size={18} />
              <span className="flex-1 leading-tight">{k}</span>
              <span className="text-xs tabular-nums">${p}</span>
            </button>
          ))}
        </div>
        <div className="flex min-h-11 items-center justify-between rounded-lg bg-foreground px-4 text-background">
          <span className="text-sm">{Object.values(on).filter(Boolean).length} added</span>
          <motion.span key={total} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.2, ease: EASE }} className="text-base font-semibold tabular-nums">${total}</motion.span>
        </div>
      </div>
    </Stage>
  );
}

/* 5. Read-to-agree: the box unlocks only after the text is scrolled to the end. Closest: DrawnCheckbox. */
export function ReadToAgree() {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [ok, setOk] = useState(false);
  const read = p >= 0.98;
  const onScroll = () => {
    const el = box.current; if (!el) return;
    setP(Math.min(1, el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
  };
  useEffect(() => { if (!read) setOk(false); }, [read]);
  const text = useMemo(() => Array.from({ length: 8 }, (_, i) => `Clause ${i + 1}. The photographer keeps the copyright and the client receives a licence for personal use of the delivered gallery.`), []);
  return (
    <Stage hint="Scroll the terms to the end to unlock the box.">
      <div className="flex w-full max-w-[330px] flex-col gap-2">
        <div className="h-1 overflow-hidden rounded bg-border"><div className="h-full bg-foreground transition-[width] duration-100" style={{ width: `${p * 100}%` }} /></div>
        <div ref={box} onScroll={onScroll} tabIndex={0} aria-label="Terms" className="h-[150px] overflow-y-auto rounded-lg border border-border bg-background p-3 text-xs leading-relaxed text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
          {text.map((t) => <p key={t} className="pb-2">{t}</p>)}
        </div>
        <button type="button" role="checkbox" aria-checked={ok} disabled={!read} onClick={() => setOk((v) => !v)} className="flex min-h-11 items-center gap-3 rounded-lg px-1 text-left text-sm text-foreground disabled:opacity-40">
          <Box on={ok} />
          <span>{read ? "I agree to the terms" : "Read to the end first"}</span>
        </button>
      </div>
    </Stage>
  );
}
