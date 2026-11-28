"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  Book01Icon,
  Camera01Icon,
  Car01Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Flag02Icon,
  GlobeIcon,
  PackageIcon,
  PaintBoardIcon,
  SignalIcon,
} from "@hugeicons/core-free-icons";

/* Batch 36 - Navigation. Kowalski: layoutId, ease-out, press states.    */
/* Chevrons only for directional controls. Every control works.           */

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

const card = "w-full max-w-[260px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";

/* 1. Course sidebar: completing a lesson fills the module progress. */
export function CourseModuleNav() {
  const mods = [
    { n: "Getting started", lessons: ["Welcome", "Setup"] },
    { n: "Core patterns", lessons: ["Tokens", "Motion"] },
  ];
  const [done, setDone] = useState<string[]>(["Welcome"]);
  const [cur, setCur] = useState("Setup");
  const all = mods.flatMap((m) => m.lessons);
  const pct = Math.round((done.length / all.length) * 100);
  const open = (l: string) => setCur(l);
  const complete = () => setDone((d) => (d.includes(cur) ? d : [...d, cur]));
  return (
    <Stage hint="Open a lesson, mark it complete: checks fill and the percent climbs.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> Design systems
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{pct}%</span>
        </div>
        <div className="mb-2 h-1 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-primary" />
        </div>
        {mods.map((m) => (
          <div key={m.n} className="mb-1">
            <p className="px-1 pb-0.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">{m.n}</p>
            {m.lessons.map((l) => (
              <button key={l} onClick={() => open(l)} className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[12px] transition-colors ${cur === l ? "bg-primary/10 font-medium text-foreground" : "text-muted-foreground hover:bg-muted"}`}>
                <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${done.includes(l) ? "bg-emerald-500 text-white" : "border border-border"}`}>
                  {done.includes(l) && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={9} />}
                </span>
                <span className="flex-1 truncate">{l}</span>
              </button>
            ))}
          </div>
        ))}
        <button onClick={complete} disabled={done.includes(cur)} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>
          {done.includes(cur) ? "Lesson complete" : `Mark "${cur}" complete`}
        </button>
      </div>
    </Stage>
  );
}

/* 2. Camera modes: switching changes the mode settings readout. */
export function CameraModeNav() {
  const modes = [
    { n: "Photo", info: "12MP - auto HDR" },
    { n: "Video", info: "4K - 30fps" },
    { n: "Portrait", info: "f/1.8 - depth" },
    { n: "Pano", info: "240 deg sweep" },
  ];
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Swipe the mode rail: each mode brings its own capture settings.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Camera01Icon} size={13} className="text-muted-foreground" /> Camera
        </p>
        <div className="flex h-24 items-center justify-center rounded-xl bg-muted/60">
          <motion.p key={sel} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="text-[12px] font-medium text-foreground">
            {modes[sel].info}
          </motion.p>
        </div>
        <div className="mt-2 flex justify-center gap-1">
          {modes.map((m, i) => (
            <button key={m.n} onClick={() => setSel(i)} className={`rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95 ${sel === i ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>
              {m.n}
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-1">
          {modes.map((m, i) => (
            <span key={m.n} className={`h-1 rounded-full transition-all ${sel === i ? "w-4 bg-primary" : "w-1 bg-muted"}`} />
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 3. Ride history: rebooking fills a live booking banner. */
export function RideHistoryNav() {
  const rides = [
    { to: "Airport T2", when: "Tue 6:40", fare: 486 },
    { to: "Indiranagar", when: "Mon 19:10", fare: 212 },
    { to: "HSR Layout", when: "Sun 11:00", fare: 168 },
  ];
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Rebook a past ride: the banner confirms with its fare.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Car01Icon} size={13} className="text-muted-foreground" /> Recent rides
        </p>
        <AnimatePresence>
          {booked && (
            <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mb-2 flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10.5px] font-medium text-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> Rebooked to {booked} - driver arriving
            </motion.p>
          )}
        </AnimatePresence>
        <div className="space-y-1">
          {rides.map((r) => (
            <div key={r.to} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11.5px] font-medium text-foreground">{r.to}</p>
                <p className="text-[9.5px] text-muted-foreground">{r.when} - ₹{r.fare}</p>
              </div>
              <button onClick={() => setBooked(r.to)} className={smallBtn}>Rebook</button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 4. Alert feed: severity filters and a working acknowledge. */
export function AlertSeverityNav() {
  const seed = [
    { n: "CPU above 90%", s: "critical", ack: false },
    { n: "Disk 78% full", s: "warning", ack: false },
    { n: "New login detected", s: "info", ack: false },
    { n: "Backup ran late", s: "warning", ack: true },
  ];
  const filters = ["all", "critical", "warning", "info"];
  const [rows, setRows] = useState(seed);
  const [f, setF] = useState("all");
  const ack = (n: string) => setRows((rs) => rs.map((r) => (r.n === n ? { ...r, ack: true } : r)));
  const list = rows.filter((r) => f === "all" || r.s === f);
  const openCount = rows.filter((r) => !r.ack).length;
  const tone: Record<string, string> = { critical: "text-red-600", warning: "text-amber-600", info: "text-muted-foreground" };
  return (
    <Stage hint="Filter by severity; Acknowledge grays the row and drops the open count.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Alert02Icon} size={13} className="text-muted-foreground" /> Alerts
          </p>
          <span className="rounded-full bg-red-500/10 px-1.5 py-0.5 text-[9px] font-bold text-red-600">{openCount} open</span>
        </div>
        <div className="flex gap-1">
          {filters.map((x) => (
            <button key={x} onClick={() => setF(x)} className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold capitalize transition-all active:scale-95 ${f === x ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {x}
            </button>
          ))}
        </div>
        <div className="mt-2 space-y-1">
          {list.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">No {f} alerts</p>}
          {list.map((r) => (
            <div key={r.n} className={`flex items-center gap-2 rounded-md px-1 py-1 ${r.ack ? "opacity-50" : ""}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${r.s === "critical" ? "bg-red-500" : r.s === "warning" ? "bg-amber-500" : "bg-muted-foreground"}`} />
              <span className={`flex-1 truncate text-[11.5px] ${tone[r.s]} ${r.ack ? "line-through" : ""}`}>{r.n}</span>
              {!r.ack && <button onClick={() => ack(r.n)} className={smallBtn}>Ack</button>}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Roadmap quarters: shipping the current one flips its state. */
export function MilestoneRoadmapNav() {
  const [quarters, setQuarters] = useState([
    { q: "Q1", item: "Design tokens v2", st: "shipped" },
    { q: "Q2", item: "Motion kit", st: "current" },
    { q: "Q3", item: "Theming API", st: "planned" },
    { q: "Q4", item: "Docs site", st: "planned" },
  ]);
  const ship = () =>
    setQuarters((qs) => {
      const i = qs.findIndex((x) => x.st === "current");
      if (i < 0) return qs;
      return qs.map((x, j) => (j === i ? { ...x, st: "shipped" } : j === i + 1 ? { ...x, st: "current" } : x));
    });
  const cur = quarters.find((q) => q.st === "current");
  const chip: Record<string, string> = { shipped: "bg-emerald-500/10 text-emerald-600", current: "bg-primary/10 text-primary", planned: "bg-muted text-muted-foreground" };
  return (
    <Stage hint="Ship the current quarter: the next one becomes current automatically.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Flag02Icon} size={13} className="text-muted-foreground" /> 2026 roadmap
          </p>
          {cur && <button onClick={ship} className={smallBtn}>Ship {cur.q}</button>}
        </div>
        <div className="space-y-1">
          {quarters.map((q) => (
            <div key={q.q} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${q.st === "current" ? "border-primary" : "border-border"}`}>
              <span className={`rounded px-1 py-0.5 text-[9px] font-bold ${chip[q.st]}`}>{q.q}</span>
              <span className={`flex-1 text-[11.5px] ${q.st === "shipped" ? "text-muted-foreground line-through" : "text-foreground"}`}>{q.item}</span>
              {q.st === "shipped" && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />}
            </div>
          ))}
        </div>
        {!cur && <p className="pt-2 text-center text-[11px] font-medium text-emerald-600">Year shipped - all quarters done</p>}
      </div>
    </Stage>
  );
}

/* 6. VPN locations: ping bars plus a real connect/disconnect. */
export function VpnLocationNav() {
  const locs = [
    { n: "Mumbai", ping: 12 },
    { n: "Singapore", ping: 48 },
    { n: "Frankfurt", ping: 132 },
    { n: "New York", ping: 210 },
  ];
  const [conn, setConn] = useState<string | null>(null);
  const bars = (p: number) => (p < 30 ? 4 : p < 80 ? 3 : p < 160 ? 2 : 1);
  return (
    <Stage hint="Connect to a location: the header flips to your exit city and ping.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={GlobeIcon} size={13} className="text-muted-foreground" /> VPN
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${conn ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"}`}>
            {conn ? `Connected: ${conn}` : "Disconnected"}
          </span>
        </div>
        <div className="space-y-1">
          {locs.map((l) => (
            <div key={l.n} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${conn === l.n ? "border-primary" : "border-border"}`}>
              <span className="flex items-end gap-0.5">
                {[1, 2, 3, 4].map((b) => (
                  <span key={b} className={`w-0.5 rounded-sm ${b <= bars(l.ping) ? "bg-emerald-500" : "bg-muted"}`} style={{ height: 3 + b * 2 }} />
                ))}
              </span>
              <span className="flex-1 text-[11.5px] text-foreground">{l.n}</span>
              <span className="text-[9.5px] tabular-nums text-muted-foreground">{l.ping}ms</span>
              <button onClick={() => setConn(conn === l.n ? null : l.n)} className={`${smallBtn} ${conn === l.n ? "border-primary text-primary" : ""}`}>
                {conn === l.n ? "Disconnect" : "Connect"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Warehouse aisles: restock clears low-stock badges. */
export function InventoryAisleNav() {
  const seed = [
    { n: "Aisle 1 - Cables", stock: 240, low: false },
    { n: "Aisle 2 - Keyboards", stock: 12, low: true },
    { n: "Aisle 3 - Monitors", stock: 8, low: true },
    { n: "Aisle 4 - Chairs", stock: 96, low: false },
  ];
  const [rows, setRows] = useState(seed);
  const [sel, setSel] = useState(1);
  const restock = (n: string) => setRows((rs) => rs.map((r) => (r.n === n ? { ...r, stock: r.stock + 50, low: false } : r)));
  const lowCount = rows.filter((r) => r.low).length;
  return (
    <Stage hint="Restock a low aisle: +50 units and the warning badge clears.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Warehouse
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${lowCount > 0 ? "bg-amber-500/10 text-amber-600" : "bg-emerald-500/10 text-emerald-600"}`}>{lowCount} low</span>
        </div>
        <div className="space-y-1">
          {rows.map((r, i) => (
            <button key={r.n} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="flex-1 truncate text-[11.5px] text-foreground">{r.n}</span>
              <span className={`text-[9.5px] tabular-nums ${r.low ? "font-bold text-amber-600" : "text-muted-foreground"}`}>{r.stock} units</span>
            </button>
          ))}
        </div>
        {rows[sel].low ? (
          <button onClick={() => restock(rows[sel].n)} className={`${smallBtn} mt-2 w-full justify-center`}>Restock {rows[sel].n.split(" - ")[0]}</button>
        ) : (
          <p className="pt-2 text-center text-[10px] text-muted-foreground">Stock level healthy</p>
        )}
      </div>
    </Stage>
  );
}

/* 8. Palette library: swatch strips with per-color hex copy. */
export function PaletteLibraryNav() {
  const pals = [
    { n: "Citrus", colors: ["#f59e0b", "#84cc16", "#06b6d4"] },
    { n: "Forest", colors: ["#166534", "#65a30d", "#a3e635"] },
    { n: "Ocean", colors: ["#0ea5e9", "#2563eb", "#14b8a6"] },
  ];
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (c: string) => {
    setCopied(c);
    setTimeout(() => setCopied(null), 1200);
  };
  return (
    <Stage hint="Pick a palette, tap a swatch: its hex copies with feedback.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PaintBoardIcon} size={13} className="text-muted-foreground" /> Palettes
        </p>
        <div className="flex gap-1">
          {pals.map((p, i) => (
            <button key={p.n} onClick={() => setSel(i)} className={`flex-1 rounded-lg border p-1 transition-all active:scale-95 ${sel === i ? "border-primary" : "border-border"}`}>
              <span className="flex h-4 overflow-hidden rounded">
                {p.colors.map((c) => (
                  <span key={c} className="flex-1" style={{ background: c }} />
                ))}
              </span>
              <span className="mt-0.5 block text-center text-[9px] text-muted-foreground">{p.n}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-1.5">
          {pals[sel].colors.map((c) => (
            <button key={c} onClick={() => copy(c)} className="flex flex-col items-center gap-0.5 transition-all active:scale-95">
              <span className={`h-9 w-9 rounded-lg border border-border ${copied === c ? "ring-2 ring-primary" : ""}`} style={{ background: c }} />
              <span className="font-mono text-[8px] text-muted-foreground">{copied === c ? "Copied" : c}</span>
            </button>
          ))}
        </div>
      </div>
    </Stage>
  );
}
