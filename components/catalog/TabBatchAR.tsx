"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book01Icon,
  Building01Icon,
  Car01Icon,
  CheckmarkCircle02Icon,
  CricketBatIcon,
  DropletIcon,
  FishIcon,
  Sun03Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 43 - Tabs. Kowalski: layoutId pill, ease-out, press states.      */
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

/* 1. Cricket: add runs per innings tab, required rate follows. */
export function CricketScoreTabs() {
  const [tab, setTab] = useState("India");
  const [score, setScore] = useState<Record<string, { r: number; w: number; o: number }>>({ India: { r: 142, w: 3, o: 20 }, Aus: { r: 0, w: 0, o: 0 } });
  const s = score[tab];
  const add = (r: number) => setScore((sc) => ({ ...sc, [tab]: { ...sc[tab], r: sc[tab].r + r, o: Math.round((sc[tab].o + 0.1) * 10) / 10 } }));
  return (
    <Stage hint="Add boundaries in each innings tab: totals really move.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={CricketBatIcon} size={13} className="text-muted-foreground" /> T20 final
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">CRR {(s.r / Math.max(1, Math.floor(s.o))).toFixed(1)}</span>
        </div>
        <TabBar id="cricket" tabs={["India", "Aus"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <p className="mb-1 text-center text-[16px] font-bold tabular-nums text-foreground">{s.r}/{s.w}</p>
            <p className="mb-2 text-center text-[9.5px] text-muted-foreground">{tab} - {s.o.toFixed(1)} overs</p>
            <div className="flex gap-1">
              {[1, 4, 6].map((r) => (
                <button key={r} onClick={() => add(r)} className={`${smallBtn} flex-1 justify-center`}>+{r}</button>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Library: returning a borrowed book moves it and shows the fine. */
export function LibraryLoanTabs() {
  const [tab, setTab] = useState("Borrowed");
  const [books, setBooks] = useState([
    { n: "The Guide", st: "Borrowed", fine: 0 },
    { n: "Malgudi Days", st: "Borrowed", fine: 20 },
    { n: "Gitanjali", st: "Returned", fine: 0 },
  ]);
  const ret = (n: string) => setBooks((bs) => bs.map((b) => (b.n === n ? { ...b, st: "Returned" } : b)));
  const list = books.filter((b) => b.st === tab);
  return (
    <Stage hint="Return a book: it moves tabs and keeps its fine note.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> City library
        </p>
        <TabBar id="library" tabs={["Borrowed", "Returned"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {list.map((b) => (
                <div key={b.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] text-foreground">{b.n}</p>
                    {b.fine > 0 && <p className="text-[9.5px] font-semibold text-amber-600">Fine ₹{b.fine}</p>}
                  </div>
                  {b.st === "Borrowed" ? <button onClick={() => ret(b.n)} className={smallBtn}>Return</button> : <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />}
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

/* 3. Aquarium: feed fish or plants per tab, care status updates. */
export function AquariumTabs() {
  const [tab, setTab] = useState("Fish");
  const [care, setCare] = useState<Record<string, string[]>>({ Fish: [], Plants: [] });
  const items: Record<string, string[]> = { Fish: ["Guppies", "Neon tetra"], Plants: ["Anubias", "Java fern"] };
  const feed = (x: string) => setCare((c) => (c[tab].includes(x) ? c : { ...c, [tab]: [...c[tab], x] }));
  const doneAll = care[tab].length === items[tab].length;
  return (
    <Stage hint="Feed everything in both tabs: each panel tracks its own.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={FishIcon} size={13} className="text-muted-foreground" /> Aquarium
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{doneAll ? `${tab} all fed` : `${care[tab].length}/${items[tab].length} fed`}</span>
        </div>
        <TabBar id="aqua" tabs={["Fish", "Plants"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {items[tab].map((x) => (
                <div key={x} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                  <span className={`flex-1 truncate text-[11.5px] ${care[tab].includes(x) ? "text-muted-foreground line-through" : "text-foreground"}`}>{x}</span>
                  <button onClick={() => feed(x)} disabled={care[tab].includes(x)} className={`${smallBtn} disabled:opacity-40`}>{care[tab].includes(x) ? "Fed" : "Feed"}</button>
                </div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Crop fields: irrigate per field tab, moisture bars rise. */
export function CropFieldTabs() {
  const [tab, setTab] = useState("Wheat");
  const [moist, setMoist] = useState<Record<string, number>>({ Wheat: 35, Paddy: 60 });
  const water = () => setMoist((m) => ({ ...m, [tab]: Math.min(100, m[tab] + 20) }));
  const v = moist[tab];
  return (
    <Stage hint="Irrigate a field: the moisture bar fills by 20 each tap.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Farm blocks
        </p>
        <TabBar id="crop" tabs={["Wheat", "Paddy"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <p className="mb-1 text-center text-[16px] font-bold tabular-nums text-foreground">{v}%</p>
            <p className="mb-1 text-center text-[9.5px] text-muted-foreground">{tab} soil moisture - {v < 40 ? "needs water" : v < 80 ? "okay" : "saturated"}</p>
            <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div animate={{ width: `${v}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className={`h-full ${v < 40 ? "bg-amber-500" : "bg-emerald-500"}`} />
            </div>
            <button onClick={water} disabled={v >= 100} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>Irrigate +20%</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Car service: log work per system tab, next-due km updates. */
export function CarServiceTabs() {
  const [tab, setTab] = useState("Oil");
  const [due, setDue] = useState<Record<string, number>>({ Oil: 2400, Brakes: 8200 });
  const [last, setLast] = useState<Record<string, number>>({ Oil: 47600, Brakes: 41800 });
  const odo = 50000;
  const service = () => { setLast((l) => ({ ...l, [tab]: odo })); setDue((d) => ({ ...d, [tab]: tab === "Oil" ? 5000 : 10000 })); };
  return (
    <Stage hint="Log a service: last-done and next-due both update.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Car01Icon} size={13} className="text-muted-foreground" /> Celerio - {odo.toLocaleString("en-IN")} km
        </p>
        <TabBar id="service" tabs={["Oil", "Brakes"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <p className="mb-1 text-center text-[12px] font-medium text-foreground">Last at {last[tab].toLocaleString("en-IN")} km</p>
            <p className="mb-2 text-center text-[10px] text-muted-foreground">Next due in {Math.max(0, last[tab] + due[tab] - odo).toLocaleString("en-IN")} km</p>
            <button onClick={service} className={`${smallBtn} w-full justify-center`}>Log {tab.toLowerCase()} service today</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Apartment dues: paying moves a flat from Pending to Paid. */
export function ApartmentDuesTabs() {
  const [tab, setTab] = useState("Pending");
  const [dues, setDues] = useState([
    { f: "B-302", amt: 2800, st: "Pending" }, { f: "C-110", amt: 2800, st: "Pending" }, { f: "A-404", amt: 2800, st: "Paid" },
  ]);
  const pay = (f: string) => setDues((ds) => ds.map((d) => (d.f === f ? { ...d, st: "Paid" } : d)));
  const list = dues.filter((d) => d.st === tab);
  return (
    <Stage hint="Collect a pending due: the flat lands in the Paid tab.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Building01Icon} size={13} className="text-muted-foreground" /> Nov maintenance
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{dues.filter((d) => d.st === "Paid").length}/3 paid</span>
        </div>
        <TabBar id="dues" tabs={["Pending", "Paid"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {list.map((d) => (
                <div key={d.f} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                  <span className="flex-1 text-[11.5px] text-foreground">{d.f}</span>
                  <span className="text-[10px] tabular-nums text-muted-foreground">₹{d.amt}</span>
                  {d.st === "Pending" ? <button onClick={() => pay(d.f)} className={smallBtn}>Collect</button> : <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />}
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

/* 7. Attendance: marking a student moves them between tabs. */
export function AttendanceTabs() {
  const [tab, setTab] = useState("Pending");
  const [kids, setKids] = useState([
    { n: "Aarav", st: "Pending" }, { n: "Diya", st: "Pending" }, { n: "Kabir", st: "Present" },
  ]);
  const mark = (n: string, st: string) => setKids((ks) => ks.map((k) => (k.n === n ? { ...k, st } : k)));
  const list = tab === "Pending" ? kids.filter((k) => k.st === "Pending") : kids.filter((k) => k.st !== "Pending");
  return (
    <Stage hint="Take attendance: present and absent both leave Pending.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-muted-foreground" /> Class 4B
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{kids.filter((k) => k.st === "Present").length} present</span>
        </div>
        <TabBar id="attend" tabs={["Pending", "Marked"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {list.map((k) => (
                <div key={k.n} className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-1.5">
                  <span className="flex-1 text-[11.5px] text-foreground">{k.n}</span>
                  {k.st === "Pending" ? (
                    <>
                      <button onClick={() => mark(k.n, "Present")} className={smallBtn}>Present</button>
                      <button onClick={() => mark(k.n, "Absent")} className={`${smallBtn} text-red-600`}>Absent</button>
                    </>
                  ) : (
                    <span className={`text-[9.5px] font-bold ${k.st === "Present" ? "text-emerald-600" : "text-red-600"}`}>{k.st}</span>
                  )}
                </div>
              ))}
              {list.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">All marked</p>}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Solar home: add loads per tab, net export updates. */
export function SolarTabs() {
  const [tab, setTab] = useState("Today");
  const [gen] = useState(4.2);
  const [loads, setLoads] = useState<Record<string, { n: string; kw: number; on: boolean }[]>>({
    Today: [{ n: "AC", kw: 1.5, on: true }, { n: "Geyser", kw: 2.0, on: false }],
    "This week": [{ n: "EV charge", kw: 3.3, on: false }, { n: "Pump", kw: 0.8, on: true }],
  });
  const used = loads[tab].filter((l) => l.on).reduce((s, l) => s + l.kw, 0);
  const net = Math.round((gen - used) * 10) / 10;
  const toggle = (n: string) => setLoads((ls) => ({ ...ls, [tab]: ls[tab].map((l) => (l.n === n ? { ...l, on: !l.on } : l)) }));
  return (
    <Stage hint="Toggle appliances: net export goes positive or negative.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Sun03Icon} size={13} className="text-muted-foreground" /> Rooftop solar
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${net >= 0 ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>{net >= 0 ? `+${net}` : net} kW net</span>
        </div>
        <TabBar id="solar" tabs={["Today", "This week"]} cur={tab} set={setTab} />
        <AnimatePresence mode="wait">
          <Panel k={tab}>
            <div className="space-y-1">
              {loads[tab].map((l) => (
                <div key={l.n} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                  <span className="flex-1 text-[11.5px] text-foreground">{l.n} <span className="text-[9.5px] text-muted-foreground">{l.kw} kW</span></span>
                  <button onClick={() => toggle(l.n)} className={`${smallBtn} ${l.on ? "border-primary text-primary" : ""}`}>{l.on ? "On" : "Off"}</button>
                </div>
              ))}
            </div>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">Generating {gen} kW - using {used} kW</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
