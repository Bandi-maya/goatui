"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  BatteryMedium01Icon,
  CheckmarkCircle02Icon,
  CodeIcon,
  GameController01Icon,
  Invoice01Icon,
  Leaf01Icon,
  StarIcon,
  Train01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 31 - Tabs. Kowalski: layoutId indicator, ease-out, press states.*/
/* Real state moves between tabs; every control works.                    */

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

function TabBar({ uid, tabs, sel, setSel, counts }: { uid: string; tabs: string[]; sel: number; setSel: (i: number) => void; counts?: (number | null)[] }) {
  return (
    <div className="flex gap-0.5 rounded-lg border border-border bg-muted/50 p-0.5">
      {tabs.map((t, i) => (
        <button key={t} onClick={() => setSel(i)} className={`relative flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${sel === i ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
          {sel === i && <motion.span layoutId={`${uid}-pill`} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} className="absolute inset-0 rounded-md bg-background shadow-sm" />}
          <span className="relative">{t}</span>
          {counts && counts[i] !== null && counts[i] !== undefined && (
            <span className={`relative rounded-full px-1 text-[9px] font-semibold ${sel === i ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{counts[i]}</span>
          )}
        </button>
      ))}
    </div>
  );
}

const card = "w-full max-w-[270px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";

/* 1. Stock watchlist: starring moves a stock into the Watchlist tab. */
export function StockWatchTabs() {
  const stocks = [
    { s: "TATAELX", p: "7,214", d: +2.4 },
    { s: "INFY", p: "1,612", d: +0.8 },
    { s: "HDFC", p: "1,704", d: -0.6 },
    { s: "RVNL", p: "412", d: +3.1 },
  ];
  const [sel, setSel] = useState(0);
  const [watch, setWatch] = useState<string[]>(["INFY"]);
  const tabs = ["All", "Gainers", "Watchlist"];
  const toggle = (s: string) => setWatch((w) => (w.includes(s) ? w.filter((x) => x !== s) : [...w, s]));
  const list = stocks.filter((st) => (sel === 1 ? st.d > 0 : sel === 2 ? watch.includes(st.s) : true));
  return (
    <Stage hint="Star a stock and it appears under Watchlist; Gainers filters by sign.">
      <div className={card}>
        <TabBar uid="stock" tabs={tabs} sel={sel} setSel={setSel} counts={[stocks.length, stocks.filter((s) => s.d > 0).length, watch.length]} />
        <div className="mt-2 space-y-1">
          {list.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">Nothing here yet</p>}
          {list.map((st) => (
            <div key={st.s} className="flex items-center gap-2 rounded-md px-1 py-1">
              <button onClick={() => toggle(st.s)} aria-label={`Watch ${st.s}`} className={`transition-all active:scale-90 ${watch.includes(st.s) ? "text-amber-500" : "text-muted-foreground/50 hover:text-muted-foreground"}`}>
                <HugeiconsIcon icon={StarIcon} size={13} />
              </button>
              <span className="flex-1 text-[12px] font-medium text-foreground">{st.s}</span>
              <span className="text-[11px] tabular-nums text-muted-foreground">₹{st.p}</span>
              <span className={`text-[10px] font-semibold tabular-nums ${st.d >= 0 ? "text-emerald-600" : "text-red-600"}`}>{st.d >= 0 ? "+" : ""}{st.d}%</span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 2. PR review tabs: approving flips the checks badge and status line. */
export function CodeReviewTabs() {
  const tabs = ["Files", "Commits", "Checks"];
  const [sel, setSel] = useState(0);
  const [approved, setApproved] = useState(false);
  const files = ["NavBatchAF.tsx +212", "catalog.json +8", "README.md +4"];
  const commits = ["a91f2c Add tab family", "b77d1e Wire loaders", "c02a9b Bump counts"];
  return (
    <Stage hint="Approve on the Checks tab: the badge and merge status update for real.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={CodeIcon} size={13} className="text-muted-foreground" />
          <p className="flex-1 truncate text-[12px] font-semibold text-foreground">PR #412: Navigation tabs</p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${approved ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>{approved ? "Approved" : "Pending"}</span>
        </div>
        <TabBar uid="pr" tabs={tabs} sel={sel} setSel={setSel} counts={[files.length, commits.length, approved ? 4 : 3]} />
        <div className="mt-2 space-y-1">
          {sel === 0 && files.map((f) => <p key={f} className="rounded-md bg-muted/60 px-2 py-1 font-mono text-[10.5px] text-foreground">{f}</p>)}
          {sel === 1 && commits.map((c) => <p key={c} className="rounded-md bg-muted/60 px-2 py-1 font-mono text-[10.5px] text-foreground">{c}</p>)}
          {sel === 2 && (
            <div className="space-y-1">
              {["Build", "Lint", "Tests", "Review"].map((c) => (
                <div key={c} className="flex items-center gap-2 rounded-md px-1 py-0.5 text-[11.5px] text-foreground">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className={c === "Review" && !approved ? "text-amber-500" : "text-emerald-600"} />
                  <span className="flex-1">{c}</span>
                  <span className="text-[10px] text-muted-foreground">{c === "Review" ? (approved ? "approved" : "waiting") : "passed"}</span>
                </div>
              ))}
              {!approved && (
                <button onClick={() => setApproved(true)} className="mt-1 w-full rounded-md bg-primary px-2 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all active:scale-95">
                  Approve pull request
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </Stage>
  );
}

/* 3. Battery usage tabs with a working saver toggle that shifts estimates. */
export function BatteryUsageTabs() {
  const tabs = ["Apps", "System"];
  const [sel, setSel] = useState(0);
  const [saver, setSaver] = useState(false);
  const apps = [
    { n: "Browser", p: 34 },
    { n: "Music", p: 21 },
    { n: "Maps", p: 12 },
  ];
  const sys = [
    { n: "Screen", p: 18 },
    { n: "Radios", p: 9 },
    { n: "Idle", p: 6 },
  ];
  const list = sel === 0 ? apps : sys;
  const hoursLeft = saver ? 14 : 9;
  return (
    <Stage hint="Battery saver really changes the estimate; bars scale with the share.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={BatteryMedium01Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Battery 62%</p>
          <span className="text-[10px] text-muted-foreground">~{hoursLeft}h left</span>
        </div>
        <TabBar uid="batt" tabs={tabs} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-1.5">
          {list.map((a) => (
            <div key={a.n}>
              <div className="flex justify-between text-[11px] text-foreground"><span>{a.n}</span><span className="tabular-nums text-muted-foreground">{saver ? Math.round(a.p * 0.7) : a.p}%</span></div>
              <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div animate={{ width: `${saver ? a.p * 0.7 : a.p}%` }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} className="h-full bg-primary" />
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => setSaver((s) => !s)} className={`${smallBtn} mt-2 w-full justify-center ${saver ? "border-primary bg-primary/10 text-primary" : "text-foreground"}`}>
          <HugeiconsIcon icon={Leaf01Icon} size={10} /> {saver ? "Saver on - estimated +5h" : "Turn on battery saver"}
        </button>
      </div>
    </Stage>
  );
}

/* 4. Metro arrivals: next-train countdown ticks for the selected line. */
export function TransitTabs() {
  const lines = [
    { n: "Blue", to: "Noida City", mins: [2, 7, 13] },
    { n: "Yellow", to: "Samaypur", mins: [4, 11, 19] },
    { n: "Violet", to: "Kashmere", mins: [1, 9, 16] },
  ];
  const [sel, setSel] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(id);
  }, []);
  const line = lines[sel];
  const shifted = line.mins.map((m) => Math.max(0, m - Math.floor(tick / 12)));
  return (
    <Stage hint="Switch lines for their platforms and arrivals; the board ticks over time.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={Train01Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Central Station</p>
          <span className="text-[10px] text-muted-foreground">Platform {sel + 1}</span>
        </div>
        <TabBar uid="metro" tabs={lines.map((l) => l.n)} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-1">
          {shifted.map((m, i) => (
            <div key={i} className="flex items-center justify-between rounded-md bg-muted/60 px-2 py-1.5">
              <span className="text-[11.5px] text-foreground">{line.n} line to {line.to}</span>
              <span className={`text-[11px] font-bold tabular-nums ${m <= 1 ? "text-emerald-600" : "text-foreground"}`}>{m === 0 ? "Arriving" : `${m} min`}</span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Invoices by status: marking paid moves the row and updates totals. */
export function InvoiceStatusTabs() {
  const seed = [
    { id: "INV-041", who: "Asha Studio", amt: 4200, st: "Sent" },
    { id: "INV-038", who: "Dev Rao", amt: 2600, st: "Overdue" },
    { id: "INV-044", who: "Meera K", amt: 1800, st: "Draft" },
  ];
  const tabs = ["Draft", "Sent", "Overdue", "Paid"];
  const [sel, setSel] = useState(1);
  const [rows, setRows] = useState(seed);
  const list = rows.filter((r) => r.st === tabs[sel]);
  const markPaid = (id: string) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, st: "Paid" } : r)));
  const total = list.reduce((a, r) => a + r.amt, 0);
  return (
    <Stage hint="Mark paid moves the invoice to Paid; counts and the tab total follow.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={Invoice01Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Invoices</p>
          <span className="text-[10px] tabular-nums text-muted-foreground">₹{total.toLocaleString("en-IN")}</span>
        </div>
        <TabBar uid="inv" tabs={tabs} sel={sel} setSel={setSel} counts={tabs.map((t) => rows.filter((r) => r.st === t).length)} />
        <div className="mt-2 space-y-1">
          {list.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">No {tabs[sel].toLowerCase()} invoices</p>}
          {list.map((r) => (
            <div key={r.id} className="flex items-center gap-2 rounded-md px-1 py-1">
              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] font-medium text-foreground">{r.id} - {r.who}</p>
                <p className="text-[10px] tabular-nums text-muted-foreground">₹{r.amt.toLocaleString("en-IN")}</p>
              </div>
              {r.st !== "Paid" && (
                <button onClick={() => markPaid(r.id)} className={smallBtn}>Mark paid</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Shift roster: assigning a person moves them between shift tabs. */
export function RosterShiftTabs() {
  const shifts = ["Morning", "Evening", "Night"];
  const seed = [
    { n: "Asha", s: "Morning" },
    { n: "Dev", s: "Morning" },
    { n: "Meera", s: "Evening" },
    { n: "Kabir", s: "Night" },
  ];
  const [sel, setSel] = useState(0);
  const [rows, setRows] = useState(seed);
  const list = rows.filter((r) => r.s === shifts[sel]);
  const move = (n: string) => setRows((rs) => rs.map((r) => (r.n === n ? { ...r, s: shifts[(shifts.indexOf(r.s) + 1) % 3] } : r)));
  return (
    <Stage hint="Rotate moves a person to the next shift; tab counts update instantly.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Cafe roster</p>
        </div>
        <TabBar uid="shift" tabs={shifts} sel={sel} setSel={setSel} counts={shifts.map((s) => rows.filter((r) => r.s === s).length)} />
        <div className="mt-2 space-y-1">
          {list.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">Nobody on this shift</p>}
          {list.map((r) => (
            <div key={r.n} className="flex items-center gap-2 rounded-md px-1 py-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary">{r.n[0]}</span>
              <span className="flex-1 text-[12px] text-foreground">{r.n}</span>
              <button onClick={() => move(r.n)} className={smallBtn}>Rotate</button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Game achievements: claiming moves a finished one to Unlocked. */
export function GameAchievementTabs() {
  const seed = [
    { n: "First win", g: 100, done: true, claimed: false },
    { n: "Hat trick", g: 250, done: true, claimed: false },
    { n: "Marathon", g: 500, done: false, claimed: false },
  ];
  const tabs = ["In progress", "Unlocked"];
  const [sel, setSel] = useState(0);
  const [rows, setRows] = useState(seed);
  const [points, setPoints] = useState(0);
  const claim = (n: string, g: number) => {
    setRows((rs) => rs.map((r) => (r.n === n ? { ...r, claimed: true } : r)));
    setPoints((p) => p + g);
  };
  const list = rows.filter((r) => (sel === 0 ? !r.claimed : r.claimed));
  return (
    <Stage hint="Claim a finished achievement: points add up and it moves to Unlocked.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={GameController01Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Achievements</p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{points} pts</span>
        </div>
        <TabBar uid="ach" tabs={tabs} sel={sel} setSel={setSel} counts={[rows.filter((r) => !r.claimed).length, rows.filter((r) => r.claimed).length]} />
        <div className="mt-2 space-y-1">
          {list.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">Nothing here yet</p>}
          {list.map((r) => (
            <div key={r.n} className="flex items-center gap-2 rounded-md px-1 py-1">
              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] font-medium text-foreground">{r.n}</p>
                <div className="mt-0.5 h-1 w-24 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full ${r.claimed || r.done ? "bg-emerald-500 w-full" : "w-2/5 bg-primary"}`} />
                </div>
              </div>
              {r.done && !r.claimed && <button onClick={() => claim(r.n, r.g)} className={smallBtn}>+{r.g}</button>}
              {r.claimed && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="text-emerald-600" />}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 8. Weekly habits: checking days really grows the streak counter. */
export function HabitWeeklyTabs() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const habits = ["Read 20 min", "Walk 5k", "No sugar"];
  const [sel, setSel] = useState(0);
  const [done, setDone] = useState<Record<string, boolean>>({ "Mon-Read 20 min": true });
  const key = (d: string, h: string) => `${d}-${h}`;
  const toggle = (h: string) => setDone((m) => ({ ...m, [key(days[sel], h)]: !m[key(days[sel], h)] }));
  const streak = days.reduce((a, d) => a + habits.filter((h) => done[key(d, h)]).length, 0);
  return (
    <Stage hint="Check habits per weekday; the streak total counts every tick.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={Analytics01Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Habits this week</p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{streak} done</span>
        </div>
        <TabBar uid="habit" tabs={days} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-1">
          {habits.map((h) => {
            const on = !!done[key(days[sel], h)];
            return (
              <button key={h} onClick={() => toggle(h)} className="flex w-full items-center gap-2 rounded-md px-1 py-1 text-left transition-colors hover:bg-muted">
                <span className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                  {on && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} />}
                </span>
                <span className={`text-[12px] ${on ? "text-foreground line-through opacity-70" : "text-foreground"}`}>{h}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Stage>
  );
}
