"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  ArrowDown01Icon,
  BarChartIcon,
  Calendar01Icon,
  CheckmarkCircle02Icon,
  CheckmarkSquare02Icon,
  Clock01Icon,
  CurrencyIcon,
  HashIcon,
  HistoryIcon,
  Layout2ColumnIcon,
  LayoutGridIcon,
  ListViewIcon,
  PieChartIcon,
  PrinterIcon,
  TextIcon,
  TransitionLeftIcon,
} from "@hugeicons/core-free-icons";

/* Batch 25 - Menus. Kowalski: origin-at-trigger entries, ease-out.      */
/* Every control works; picks change real demo state. Chevrons only.      */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95 sm:text-[11.5px]";
const item =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted";
const popCls =
  "absolute top-full z-20 mt-1.5 w-full max-w-[250px] rounded-xl border border-border bg-popover p-1.5 shadow-lg shadow-black/5";
const check = <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="ml-auto text-primary" />;

function Panel({ children, open }: { children: React.ReactNode; open: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -3 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          style={{ transformOrigin: "top left" }}
          className={popCls}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Chev({ open }: { open: boolean }) {
  return (
    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
      <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
    </motion.span>
  );
}

/* 1. Currency menu with a live conversion readout. */
export function CurrencyMenu() {
  const cur = [
    ["USD", "$", 1], ["EUR", "\u20ac", 0.92], ["INR", "\u20b9", 84.2], ["GBP", "\u00a3", 0.79], ["JPY", "\u00a5", 149.5],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const converted = (120 * cur[sel][2]).toFixed(cur[sel][0] === "JPY" ? 0 : 2);
  return (
    <Stage hint="Picking a currency re-converts the $120 sample invoice on the spot.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <p className="rounded-lg border border-border bg-card px-3 py-2 text-[13px] font-semibold tabular-nums">
          Invoice total: {cur[sel][1]}{converted} {cur[sel][0]}
        </p>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            <HugeiconsIcon icon={CurrencyIcon} size={13} className="text-muted-foreground" />
            {cur[sel][0]}
            <Chev open={open} />
          </button>
          <Panel open={open}>
            {cur.map((c, i) => (
              <button key={c[0]} onClick={() => { setSel(i); setOpen(false); }} className={item}>
                <span className="w-5 text-center font-semibold">{c[1]}</span>
                <span className="flex-1">{c[0]}</span>
                <span className="text-[10px] tabular-nums text-muted-foreground">x{c[2]}</span>
                {i === sel && check}
              </button>
            ))}
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 2. Editor split-view picker with a live pane preview. */
export function SplitViewMenu() {
  const layouts = ["Single", "Columns", "Rows", "Grid"] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Each split option re-tiles the demo panes instantly.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <div className={`grid h-24 w-full gap-1 ${sel === 0 ? "grid-cols-1" : sel === 1 ? "grid-cols-2" : sel === 2 ? "grid-rows-2" : "grid-cols-2 grid-rows-2"}`}>
          {(sel === 0 ? [0] : sel === 3 ? [0, 1, 2, 3] : [0, 1]).map((p) => (
            <motion.div layout key={p} transition={{ duration: 0.22, ease: EASE_OUT }} className="flex items-center justify-center rounded-md border border-border bg-card text-[9.5px] text-muted-foreground">
              pane {p + 1}
            </motion.div>
          ))}
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            <HugeiconsIcon icon={Layout2ColumnIcon} size={13} className="text-muted-foreground" />
            {layouts[sel]} view
            <Chev open={open} />
          </button>
          <Panel open={open}>
            {layouts.map((l, i) => (
              <button key={l} onClick={() => { setSel(i); setOpen(false); }} className={item}>
                <HugeiconsIcon icon={i === 3 ? LayoutGridIcon : Layout2ColumnIcon} size={13} className="text-muted-foreground" />
                <span className="flex-1">{l}</span>
                {i === sel && check}
              </button>
            ))}
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 3. Chart type menu with a swapping mini preview. */
export function ChartTypeMenu() {
  const types = [
    ["Line", Analytics01Icon], ["Bars", BarChartIcon], ["Pie", PieChartIcon],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Line, bars or pie: the preview redraws to the picked chart type.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <div className="flex h-20 w-full items-end justify-center gap-1.5 rounded-lg border border-border bg-card p-2">
          {sel === 0 && (
            <svg viewBox="0 0 120 40" className="h-full w-full">
              <polyline points="0,32 20,24 40,28 60,12 80,18 100,6 120,10" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary" />
            </svg>
          )}
          {sel === 1 && [38, 62, 45, 80, 55, 92].map((h, i) => (
            <motion.span key={i} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.2, ease: EASE_OUT, delay: i * 0.03 }} style={{ height: `${h}%`, transformOrigin: "bottom" }} className="w-4 rounded-sm bg-primary/80" />
          ))}
          {sel === 2 && (
            <span className="h-14 w-14 rounded-full border-8 border-primary/80" style={{ borderRightColor: "var(--muted)", borderBottomColor: "var(--muted-foreground)" }} />
          )}
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            {React.createElement(HugeiconsIcon, { icon: types[sel][1], size: 13, className: "text-muted-foreground" })}
            {types[sel][0]}
            <Chev open={open} />
          </button>
          <Panel open={open}>
            {types.map((t, i) => (
              <button key={t[0]} onClick={() => { setSel(i); setOpen(false); }} className={item}>
                <HugeiconsIcon icon={t[1]} size={13} className="text-muted-foreground" />
                <span className="flex-1">{t[0]}</span>
                {i === sel && check}
              </button>
            ))}
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 4. Form-builder field type menu that really appends fields. */
export function FieldTypeMenu() {
  const types = [
    ["Short text", TextIcon], ["Number", HashIcon], ["Date", Calendar01Icon], ["Checkbox", CheckmarkSquare02Icon], ["Dropdown", ListViewIcon],
  ] as const;
  const [open, setOpen] = useState(false);
  const [fields, setFields] = useState<string[]>(["Short text"]);
  return (
    <Stage hint="Every pick appends that field type to the mini form below the trigger.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-2.5">
        <div className="w-full space-y-1 rounded-lg border border-border bg-card p-2">
          {fields.map((f, i) => (
            <p key={i} className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2 py-1 text-[10.5px]">
              <span className="text-muted-foreground">{i + 1}.</span> {f}
            </p>
          ))}
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            Add field
            <Chev open={open} />
          </button>
          <Panel open={open}>
            {types.map((t) => (
              <button key={t[0]} onClick={() => { setFields((f) => [...f, t[0]]); setOpen(false); }} className={item}>
                <HugeiconsIcon icon={t[1]} size={13} className="text-muted-foreground" />
                <span className="flex-1">{t[0]}</span>
              </button>
            ))}
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 5. Widget grid-size picker that resizes a demo tile. */
export function WidgetSizeMenu() {
  const sizes = [["1 x 1", "col-span-1 row-span-1"], ["2 x 1", "col-span-2 row-span-1"], ["2 x 2", "col-span-2 row-span-2"]] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Pick a span and the highlighted widget re-tiles inside the demo grid.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <div className="grid h-24 w-full grid-cols-3 grid-rows-2 gap-1">
          <motion.div layout transition={{ duration: 0.22, ease: EASE_OUT }} className={`flex items-center justify-center rounded-md border-2 border-primary bg-primary/10 text-[9.5px] font-semibold text-primary ${sizes[sel][1]}`}>
            widget
          </motion.div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-dashed border-border bg-card" />
          ))}
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            <HugeiconsIcon icon={LayoutGridIcon} size={13} className="text-muted-foreground" />
            Size {sizes[sel][0]}
            <Chev open={open} />
          </button>
          <Panel open={open}>
            {sizes.map((s, i) => (
              <button key={s[0]} onClick={() => { setSel(i); setOpen(false); }} className={item}>
                <span className={`inline-block rounded-sm border-2 border-primary/60 ${i === 0 ? "h-2.5 w-2.5" : i === 1 ? "h-2.5 w-5" : "h-4 w-4"}`} />
                <span className="flex-1">{s[0]}</span>
                {i === sel && check}
              </button>
            ))}
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 6. Version rollback: restore moves the current badge. */
export function RollbackVersionMenu() {
  const [versions, setVersions] = useState([
    { v: "v12", t: "2 min ago", cur: true },
    { v: "v11", t: "1 hr ago", cur: false },
    { v: "v10", t: "yesterday", cur: false },
    { v: "v9", t: "Mon", cur: false },
  ]);
  const [open, setOpen] = useState(false);
  const restore = (i: number) => {
    setVersions((vs) => vs.map((x, j) => ({ ...x, cur: j === i })));
    setOpen(false);
  };
  const cur = versions.find((x) => x.cur);
  return (
    <Stage hint="Restore really rolls back: the current badge and trigger move to the picked version.">
      <div className="relative w-full max-w-[250px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={HistoryIcon} size={13} className="text-muted-foreground" />
          {cur?.v} is live
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {versions.map((x, i) => (
            <div key={x.v} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[12px] transition-colors hover:bg-muted">
              <span className="flex-1 font-medium">{x.v}</span>
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground"><HugeiconsIcon icon={Clock01Icon} size={10} />{x.t}</span>
              {x.cur ? (
                <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">live</span>
              ) : (
                <button onClick={() => restore(i)} className="rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95">Restore</button>
              )}
            </div>
          ))}
        </Panel>
      </div>
    </Stage>
  );
}

/* 7. Print layout menu with a rotating page preview. */
export function PrintLayoutMenu() {
  const modes = [
    ["Portrait", "h-20 w-14"], ["Landscape", "h-14 w-20"],
  ] as const;
  const margins = [["Normal", "p-2"], ["Narrow", "p-1"], ["Wide", "p-3"]] as const;
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState(0);
  const [margin, setMargin] = useState(0);
  return (
    <Stage hint="Orientation and margins both reshape the page preview before printing.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <motion.div layout transition={{ duration: 0.22, ease: EASE_OUT }} className={`rounded-sm border border-border bg-card shadow-sm ${modes[mode][1]} ${margins[margin][1]}`}>
          <div className="h-full w-full rounded-sm bg-muted/60" />
        </motion.div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            <HugeiconsIcon icon={PrinterIcon} size={13} className="text-muted-foreground" />
            {modes[mode][0]} - {margins[margin][0]}
            <Chev open={open} />
          </button>
          <Panel open={open}>
            <p className="px-2 pb-0.5 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Orientation</p>
            {modes.map((m, i) => (
              <button key={m[0]} onClick={() => setMode(i)} className={item}>
                <span className="flex-1">{m[0]}</span>
                {i === mode && check}
              </button>
            ))}
            <p className="px-2 pb-0.5 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Margins</p>
            {margins.map((m, i) => (
              <button key={m[0]} onClick={() => setMargin(i)} className={item}>
                <span className="flex-1">{m[0]}</span>
                {i === margin && check}
              </button>
            ))}
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 8. Easing picker: the demo dot runs the selected curve. */
export function TransitionEasingMenu() {
  const curves = [
    ["Ease-out (Kowalski)", [0.23, 1, 0.32, 1]],
    ["Linear", [0, 0, 1, 1]],
    ["Ease-in-out", [0.42, 0, 0.58, 1]],
    ["Snappy spring", [0.2, 1.4, 0.4, 1]],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [run, setRun] = useState(0);
  const pick = (i: number) => { setSel(i); setOpen(false); setRun((r) => r + 1); };
  return (
    <Stage hint="Each pick replays the dot with that exact cubic-bezier - watch the spring overshoot.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <div className="flex h-8 w-full items-center rounded-lg border border-border bg-card px-3">
          <motion.span
            key={run}
            initial={{ x: 0 }}
            animate={{ x: 150 }}
            transition={{ duration: 0.9, ease: curves[sel][1] as unknown as [number, number, number, number] }}
            className="h-3 w-3 rounded-full bg-primary"
          />
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            <HugeiconsIcon icon={TransitionLeftIcon} size={13} className="text-muted-foreground" />
            {curves[sel][0]}
            <Chev open={open} />
          </button>
          <Panel open={open}>
            {curves.map((c, i) => (
              <button key={c[0]} onClick={() => pick(i)} className={item}>
                <span className="flex-1">{c[0]}</span>
                <span className="text-[9px] tabular-nums text-muted-foreground">{String(c[1].join(", "))}</span>
                {i === sel && check}
              </button>
            ))}
          </Panel>
        </div>
        <button onClick={() => setRun((r) => r + 1)} className="text-[10px] font-medium text-primary transition-transform active:scale-95">Replay</button>
      </div>
    </Stage>
  );
}
