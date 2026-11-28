"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Airplane01Icon,
  CheckmarkCircle02Icon,
  HelpCircleIcon,
  Home01Icon,
  Ticket01Icon,
  TShirtIcon,
  UserGroupIcon,
  Wallet01Icon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 39 - Tabs. Kowalski: layoutId pill, ease-out, press states.      */
/* Every tab switches a real panel; every panel control works.            */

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

function TabBar({ id, tabs, cur, set }: { id: string; tabs: string[]; cur: string; set: (t: string) => void }) {
  return (
    <div className="mb-2 flex rounded-full bg-muted p-0.5">
      {tabs.map((t) => (
        <button key={t} onClick={() => set(t)} className={`relative flex-1 rounded-full px-2 py-1 text-[10.5px] font-semibold transition-colors ${cur === t ? "text-foreground" : "text-muted-foreground"}`}>
          {cur === t && <motion.span layoutId={`pill-${id}`} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-card shadow-sm" />}
          <span className="relative">{t}</span>
        </button>
      ))}
    </div>
  );
}

function Panel({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div key={k} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

/* 1. Bank accounts: each account tab has a working deposit. */
export function BankAccountTabs() {
  const [tab, setTab] = useState("Savings");
  const [bal, setBal] = useState<Record<string, number>>({ Savings: 84200, Current: 12650, FD: 250000 });
  return (
    <Stage hint="Switch accounts and deposit: each balance is its own.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Wallet01Icon} size={13} className="text-muted-foreground" /> Accounts
        </p>
        <TabBar id="bank" tabs={["Savings", "Current", "FD"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <p className="mb-1 text-center text-[16px] font-bold tabular-nums text-foreground">₹{bal[tab].toLocaleString("en-IN")}</p>
            <p className="mb-2 text-center text-[9.5px] text-muted-foreground">{tab} balance</p>
            <button onClick={() => setBal((b) => ({ ...b, [tab]: b[tab] + 1000 }))} className={`${smallBtn} w-full justify-center`}>Deposit ₹1,000</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Movie showtimes: pick a day tab, tap a time to hold tickets. */
export function MovieShowtimeTabs() {
  const days: Record<string, string[]> = { Today: ["1:20 PM", "6:45 PM", "10:15 PM"], Tomorrow: ["11:00 AM", "4:30 PM"], Sunday: ["2:00 PM", "7:40 PM"] };
  const [tab, setTab] = useState("Today");
  const [held, setHeld] = useState<string | null>(null);
  return (
    <Stage hint="Pick a day, tap a showtime: two seats get held.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Ticket01Icon} size={13} className="text-muted-foreground" /> Skyline 9 - PVR
        </p>
        <TabBar id="movie" tabs={Object.keys(days)} cur={tab} set={(t) => { setTab(t); setHeld(null); }} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="mb-2 flex flex-wrap gap-1">
              {days[tab].map((t) => (
                <button key={t} onClick={() => setHeld(t)} className={`rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95 ${held === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{t}</button>
              ))}
            </div>
            <p className="text-center text-[10px] text-muted-foreground">{held ? `2 seats held for ${held} (${tab})` : "Tap a showtime to hold seats"}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Quiz: answer questions per subject tab, score climbs. */
export function QuizTabs() {
  const qs: Record<string, { q: string; a: string[]; right: number }> = {
    Math: { q: "7 x 8 = ?", a: ["54", "56", "64"], right: 1 },
    Geo: { q: "Capital of Japan?", a: ["Osaka", "Kyoto", "Tokyo"], right: 2 },
  };
  const [tab, setTab] = useState("Math");
  const [answered, setAnswered] = useState<Record<string, number | null>>({ Math: null, Geo: null });
  const score = Object.entries(answered).filter(([k, v]) => v === qs[k].right).length;
  return (
    <Stage hint="Answer in each tab: the score only counts right picks.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={HelpCircleIcon} size={13} className="text-muted-foreground" /> Quiz
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">Score {score}/2</span>
        </div>
        <TabBar id="quiz" tabs={Object.keys(qs)} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <p className="mb-2 text-center text-[12px] font-medium text-foreground">{qs[tab].q}</p>
            <div className="flex gap-1">
              {qs[tab].a.map((x, i) => {
                const pick = answered[tab];
                const cls = pick === null ? "bg-muted text-muted-foreground" : i === qs[tab].right ? "bg-emerald-500/15 text-emerald-600" : pick === i ? "bg-red-500/15 text-red-600" : "bg-muted text-muted-foreground";
                return <button key={x} disabled={pick !== null} onClick={() => setAnswered((s) => ({ ...s, [tab]: i }))} className={`flex-1 rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95 disabled:opacity-90 ${cls}`}>{x}</button>;
              })}
            </div>
            {answered[tab] !== null && <p className="pt-2 text-center text-[10px] font-medium text-muted-foreground">{answered[tab] === qs[tab].right ? "Correct" : "Not quite"}</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Chores: room tabs with working check-offs and a left counter. */
export function ChoresTabs() {
  const seed: Record<string, { n: string; done: boolean }[]> = {
    Kitchen: [{ n: "Wipe counters", done: true }, { n: "Run dishwasher", done: false }],
    Laundry: [{ n: "Wash whites", done: false }, { n: "Fold towels", done: false }],
  };
  const [tab, setTab] = useState("Kitchen");
  const [rooms, setRooms] = useState(seed);
  const toggle = (n: string) => setRooms((r) => ({ ...r, [tab]: r[tab].map((c) => (c.n === n ? { ...c, done: !c.done } : c)) }));
  const left = rooms[tab].filter((c) => !c.done).length;
  return (
    <Stage hint="Check chores off per room: the counter tracks what is left.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Home01Icon} size={13} className="text-muted-foreground" /> Chores
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{left} left in {tab}</span>
        </div>
        <TabBar id="chores" tabs={Object.keys(rooms)} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {rooms[tab].map((c) => (
                <button key={c.n} onClick={() => toggle(c.n)} className="flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[12px] transition-colors hover:bg-muted">
                  <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${c.done ? "bg-emerald-500 text-white" : "border border-border"}`}>
                    {c.done && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={9} />}
                  </span>
                  <span className={`flex-1 truncate ${c.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{c.n}</span>
                </button>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Flights: arrivals and departures tabs with a working watch. */
export function FlightStatusTabs() {
  const lists: Record<string, { f: string; route: string; st: string }[]> = {
    Arrivals: [{ f: "6E 204", route: "DEL - BLR", st: "On time" }, { f: "AI 505", route: "BOM - BLR", st: "Delayed 20m" }],
    Departures: [{ f: "6E 611", route: "BLR - HYD", st: "Boarding" }, { f: "QP 112", route: "BLR - GOI", st: "On time" }],
  };
  const [tab, setTab] = useState("Arrivals");
  const [watch, setWatch] = useState<string[]>([]);
  const toggle = (f: string) => setWatch((w) => (w.includes(f) ? w.filter((x) => x !== f) : [...w, f]));
  return (
    <Stage hint="Watch flights from either tab: the header counts them.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Airplane01Icon} size={13} className="text-muted-foreground" /> BLR airport
          </p>
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">Watching {watch.length}</span>
        </div>
        <TabBar id="flights" tabs={Object.keys(lists)} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {lists[tab].map((x) => (
                <div key={x.f} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-medium text-foreground">{x.f} <span className="font-normal text-muted-foreground">{x.route}</span></p>
                    <p className={`text-[9.5px] ${x.st.includes("Delayed") ? "text-amber-600" : "text-emerald-600"}`}>{x.st}</p>
                  </div>
                  <button onClick={() => toggle(x.f)} className={`${smallBtn} ${watch.includes(x.f) ? "border-primary text-primary" : ""}`}>{watch.includes(x.f) ? "Watching" : "Watch"}</button>
                </div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Team leave: approving a request moves it to the other tab. */
export function TeamLeaveTabs() {
  const [tab, setTab] = useState("Pending");
  const [rows, setRows] = useState([
    { n: "Ananya - Dec 12", st: "Pending" },
    { n: "Rohit - Dec 18", st: "Pending" },
    { n: "Meera - Jan 2", st: "Approved" },
  ]);
  const approve = (n: string) => setRows((rs) => rs.map((r) => (r.n === n ? { ...r, st: "Approved" } : r)));
  const list = rows.filter((r) => r.st === tab);
  return (
    <Stage hint="Approve a pending request: it lands in the Approved tab.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-muted-foreground" /> Leave requests
        </p>
        <TabBar id="leave" tabs={["Pending", "Approved"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {list.map((r) => (
                <div key={r.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                  <span className="flex-1 truncate text-[11.5px] text-foreground">{r.n}</span>
                  {r.st === "Pending" ? (
                    <button onClick={() => approve(r.n)} className={smallBtn}>Approve</button>
                  ) : (
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />
                  )}
                </div>
              ))}
              {list.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">Nothing {tab.toLowerCase()}</p>}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Meter readings: submit a reading per utility, estimate updates. */
export function MeterReadingTabs() {
  const utils: Record<string, { unit: string; rate: number }> = { Power: { unit: "kWh", rate: 7 }, Gas: { unit: "scm", rate: 52 } };
  const [tab, setTab] = useState("Power");
  const [read, setRead] = useState<Record<string, number>>({ Power: 120, Gas: 8 });
  const est = Math.round(read[tab] * utils[tab].rate);
  return (
    <Stage hint="Bump the reading in each tab: the bill estimate follows.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> Utilities
        </p>
        <TabBar id="meter" tabs={Object.keys(utils)} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <p className="mb-1 text-center text-[16px] font-bold tabular-nums text-foreground">{read[tab]} {utils[tab].unit}</p>
            <p className="mb-2 text-center text-[9.5px] text-muted-foreground">Est. bill ₹{est.toLocaleString("en-IN")}</p>
            <div className="flex gap-1">
              <button onClick={() => setRead((r) => ({ ...r, [tab]: r[tab] + 10 }))} className={`${smallBtn} flex-1 justify-center`}>Add 10 {utils[tab].unit}</button>
              <button onClick={() => setRead((r) => ({ ...r, [tab]: Math.max(0, r[tab] - 10) }))} className={`${smallBtn} flex-1 justify-center`}>Subtract 10</button>
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Wardrobe: build today's outfit from category tabs. */
export function WardrobeTabs() {
  const items: Record<string, string[]> = { Tops: ["White tee", "Denim shirt", "Kurta"], Bottoms: ["Jeans", "Chinos", "Shorts"] };
  const [tab, setTab] = useState("Tops");
  const [outfit, setOutfit] = useState<string[]>(["White tee"]);
  const toggle = (x: string) => setOutfit((o) => (o.includes(x) ? o.filter((i) => i !== x) : [...o, x]));
  return (
    <Stage hint="Tap pieces in both tabs to build or trim the outfit.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={TShirtIcon} size={13} className="text-muted-foreground" /> Today's outfit
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{outfit.length} pieces</span>
        </div>
        <TabBar id="wardrobe" tabs={Object.keys(items)} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="flex flex-wrap gap-1">
              {items[tab].map((x) => (
                <button key={x} onClick={() => toggle(x)} className={`rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95 ${outfit.includes(x) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{x}</button>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
        <p className="pt-2 text-center text-[9.5px] text-muted-foreground">{outfit.length ? outfit.join(" + ") : "Nothing picked yet"}</p>
      </div>
    </Stage>
  );
}
