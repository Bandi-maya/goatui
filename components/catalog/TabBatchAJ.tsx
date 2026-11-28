"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  File01Icon,
  FuelStationIcon,
  HeartCheckIcon,
  Medicine01Icon,
  Money03Icon,
  PiggyBankIcon,
  PlusSignIcon,
  TrophyIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 35 - Tabs. Kowalski: layoutId indicator, ease-out, press states.*/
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

/* 1. Pet care day plan: marking tasks done fills the progress ring. */
export function PetCareTabs() {
  const tabs = ["Feeding", "Walks", "Vet"];
  const [sel, setSel] = useState(0);
  const [done, setDone] = useState<Record<string, boolean>>({ "Feeding-Breakfast kibble": true });
  const tasks: Record<string, string[]> = {
    Feeding: ["Breakfast kibble", "Evening wet food"],
    Walks: ["Morning loop", "Park session"],
    Vet: ["Deworming tablet", "Annual checkup"],
  };
  const all = Object.values(tasks).flat();
  const doneCount = all.filter((t) => Object.entries(done).some(([k, v]) => v && k.endsWith(t))).length;
  const toggle = (t: string) => setDone((m) => ({ ...m, [`${tabs[sel]}-${t}`]: !m[`${tabs[sel]}-${t}`] }));
  return (
    <Stage hint="Tick tasks in each tab; the day progress counts every one.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={HeartCheckIcon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Bruno&apos;s day</p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{doneCount}/{all.length} done</span>
        </div>
        <TabBar uid="pet" tabs={tabs} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-1">
          {tasks[tabs[sel]].map((t) => {
            const on = !!done[`${tabs[sel]}-${t}`];
            return (
              <button key={t} onClick={() => toggle(t)} className="flex w-full items-center gap-2 rounded-md px-1 py-1 text-left transition-colors hover:bg-muted">
                <span className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                  {on && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} />}
                </span>
                <span className={`text-[12px] ${on ? "text-foreground line-through opacity-70" : "text-foreground"}`}>{t}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Stage>
  );
}

/* 2. Fuel log: adding a fill-up recomputes the running mileage. */
export function CarFuelTabs() {
  const tabs = ["This month", "Last month"];
  const [sel, setSel] = useState(0);
  const [fills, setFills] = useState<{ l: number; km: number }[]>([
    { l: 32, km: 480 },
    { l: 28, km: 420 },
  ]);
  const totalKm = fills.reduce((a, f) => a + f.km, 0);
  const totalL = fills.reduce((a, f) => a + f.l, 0);
  const mileage = (totalKm / totalL).toFixed(1);
  const addFill = () => setFills((f) => [...f, { l: 30, km: 455 }]);
  return (
    <Stage hint="Add a fill-up: the log grows and the average mileage recomputes.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={FuelStationIcon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">City mileage</p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{mileage} km/l</span>
        </div>
        <TabBar uid="fuel" tabs={tabs} sel={sel} setSel={setSel} counts={[fills.length, 3]} />
        <div className="mt-2 space-y-1">
          {sel === 0 ? (
            <>
              {fills.map((f, i) => (
                <p key={i} className="flex justify-between rounded-md bg-muted/60 px-2 py-1 text-[11px] text-foreground">
                  <span>{f.l}L fill-up</span>
                  <span className="tabular-nums text-muted-foreground">{f.km} km</span>
                </p>
              ))}
              <button onClick={addFill} className={`${smallBtn} w-full justify-center`}>
                <HugeiconsIcon icon={PlusSignIcon} size={10} /> Add fill-up
              </button>
            </>
          ) : (
            <p className="py-3 text-center text-[11px] text-muted-foreground">3 fill-ups, 1,310 km, 15.9 km/l</p>
          )}
        </div>
      </div>
    </Stage>
  );
}

/* 3. Payslip months with earnings, deductions and a live net. */
export function SalarySlipTabs() {
  const months = [
    { m: "October", earn: [["Base", 85000], ["Bonus", 12000]], ded: [["Tax", 9700], ["PF", 5100]] },
    { m: "November", earn: [["Base", 85000], ["Bonus", 0]], ded: [["Tax", 8500], ["PF", 5100]] },
    { m: "December", earn: [["Base", 85000], ["Bonus", 24000]], ded: [["Tax", 12100], ["PF", 5100]] },
  ];
  const [sel, setSel] = useState(1);
  const mo = months[sel];
  const earn = mo.earn.reduce((a, e) => a + Number(e[1]), 0);
  const ded = mo.ded.reduce((a, d) => a + Number(d[1]), 0);
  return (
    <Stage hint="Switch months: every line and the net pay recalculates.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={Money03Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Payslips 2026</p>
        </div>
        <TabBar uid="pay" tabs={months.map((x) => x.m.slice(0, 3))} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-0.5 text-[11px]">
          {mo.earn.map((e) => (
            <p key={e[0]} className="flex justify-between px-1 py-0.5 text-foreground"><span>{e[0]}</span><span className="tabular-nums">₹{Number(e[1]).toLocaleString("en-IN")}</span></p>
          ))}
          {mo.ded.map((d) => (
            <p key={d[0]} className="flex justify-between px-1 py-0.5 text-red-600"><span>- {d[0]}</span><span className="tabular-nums">₹{Number(d[1]).toLocaleString("en-IN")}</span></p>
          ))}
          <p className="flex justify-between border-t border-border px-1 pt-1 text-[12px] font-bold text-foreground">
            <span>Net pay</span><span className="tabular-nums">₹{(earn - ded).toLocaleString("en-IN")}</span>
          </p>
        </div>
      </div>
    </Stage>
  );
}

/* 4. Medication schedule: taking doses drives the adherence readout. */
export function MedicationTabs() {
  const tabs = ["Morning", "Noon", "Night"];
  const doses: Record<string, string[]> = {
    Morning: ["Vitamin D", "Iron"],
    Noon: ["Antacid"],
    Night: ["Magnesium", "Melatonin"],
  };
  const [sel, setSel] = useState(0);
  const [taken, setTaken] = useState<string[]>(["Morning-Vitamin D"]);
  const all = Object.entries(doses).flatMap(([k, v]) => v.map((d) => `${k}-${d}`));
  const pct = Math.round((taken.length / all.length) * 100);
  const toggle = (d: string) => {
    const k = `${tabs[sel]}-${d}`;
    setTaken((t) => (t.includes(k) ? t.filter((x) => x !== k) : [...t, k]));
  };
  return (
    <Stage hint="Check doses off; the adherence ring and percentage follow.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={Medicine01Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Today&apos;s doses</p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{pct}% taken</span>
        </div>
        <TabBar uid="med" tabs={tabs} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-1">
          {doses[tabs[sel]].map((d) => {
            const on = taken.includes(`${tabs[sel]}-${d}`);
            return (
              <button key={d} onClick={() => toggle(d)} className="flex w-full items-center gap-2 rounded-md px-1 py-1 text-left transition-colors hover:bg-muted">
                <span className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                  {on && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} />}
                </span>
                <span className={`text-[12px] ${on ? "text-foreground line-through opacity-70" : "text-foreground"}`}>{d}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Stage>
  );
}

/* 5. League table: simulating a round re-sorts the standings. */
export function LeagueStandingsTabs() {
  const groups = ["Group A", "Group B"];
  const [sel, setSel] = useState(0);
  const [teams, setTeams] = useState([
    { n: "Falcons", g: 0, p: 7 },
    { n: "Bears", g: 0, p: 5 },
    { n: "Wolves", g: 1, p: 9 },
    { n: "Tigers", g: 1, p: 4 },
  ]);
  const [round, setRound] = useState(3);
  const simulate = () => {
    setTeams((ts) => ts.map((t) => ({ ...t, p: t.p + [0, 1, 3][Math.floor(Math.random() * 3)] })));
    setRound((r) => r + 1);
  };
  const rows = teams.filter((t) => t.g === sel).sort((a, b) => b.p - a.p);
  return (
    <Stage hint="Simulate a round: points add randomly and the table re-sorts live.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={TrophyIcon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Season round {round}</p>
          <button onClick={simulate} className={smallBtn}>Simulate</button>
        </div>
        <TabBar uid="league" tabs={groups} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-1">
          {rows.map((t, i) => (
            <motion.div key={t.n} layout transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} className="flex items-center gap-2 rounded-md bg-muted/60 px-2 py-1">
              <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold ${i === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{i + 1}</span>
              <span className="flex-1 text-[12px] text-foreground">{t.n}</span>
              <span className="text-[11px] font-bold tabular-nums text-foreground">{t.p} pts</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Savings goals: adding money fills each goal ring for real. */
export function SavingsGoalTabs() {
  const seed = [
    { n: "Goa trip", goal: 40000, saved: 23000 },
    { n: "New laptop", goal: 90000, saved: 61000 },
    { n: "Emergency", goal: 150000, saved: 45000 },
  ];
  const [sel, setSel] = useState(0);
  const [goals, setGoals] = useState(seed);
  const g = goals[sel];
  const pct = Math.min(100, Math.round((g.saved / g.goal) * 100));
  const add = () => setGoals((gs) => gs.map((x, i) => (i === sel ? { ...x, saved: Math.min(x.goal, x.saved + 5000) } : x)));
  return (
    <Stage hint="Add 5,000 to the open goal: the bar and percentage climb to 100.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={PiggyBankIcon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Savings goals</p>
        </div>
        <TabBar uid="save" tabs={goals.map((x) => x.n.split(" ")[0])} sel={sel} setSel={setSel} />
        <div className="mt-3 text-center">
          <p className="text-[12px] font-semibold text-foreground">{g.n}</p>
          <p className="text-[10px] tabular-nums text-muted-foreground">₹{g.saved.toLocaleString("en-IN")} of ₹{g.goal.toLocaleString("en-IN")}</p>
          <div className="mx-auto mt-2 h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-muted">
            <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} className={`h-full ${pct >= 100 ? "bg-emerald-500" : "bg-primary"}`} />
          </div>
          <p className="pt-1 text-[10px] font-bold tabular-nums text-primary">{pct}%</p>
          {pct >= 100 ? (
            <p className="pt-2 text-[11px] font-medium text-emerald-600">Goal reached!</p>
          ) : (
            <button onClick={add} className={`${smallBtn} mt-2`}>
              <HugeiconsIcon icon={PlusSignIcon} size={10} /> Add ₹5,000
            </button>
          )}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Resume sections: adding bullets raises the completeness score. */
export function ResumeSectionTabs() {
  const seed = [
    { s: "Summary", bullets: ["Product lead, 6 yrs"], max: 3 },
    { s: "Experience", bullets: ["GOAT UI", "Paytm"], max: 4 },
    { s: "Skills", bullets: ["React"], max: 5 },
  ];
  const [sel, setSel] = useState(1);
  const [secs, setSecs] = useState(seed);
  const cur = secs[sel];
  const pct = Math.round((cur.bullets.length / cur.max) * 100);
  const total = Math.round((secs.reduce((a, x) => a + x.bullets.length / x.max, 0) / secs.length) * 100);
  const add = () => setSecs((ss) => ss.map((x, i) => (i === sel && x.bullets.length < x.max ? { ...x, bullets: [...x.bullets, `Point ${x.bullets.length + 1}`] } : x)));
  return (
    <Stage hint="Add bullets to a section: its score and the total rise.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={File01Icon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Resume builder</p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{total}% complete</span>
        </div>
        <TabBar uid="cv" tabs={secs.map((x) => x.s)} sel={sel} setSel={setSel} />
        <div className="mt-2 space-y-1">
          {cur.bullets.map((b, i) => (
            <p key={i} className="rounded-md bg-muted/60 px-2 py-1 text-[11px] text-foreground">- {b}</p>
          ))}
          {cur.bullets.length < cur.max ? (
            <button onClick={add} className={`${smallBtn} w-full justify-center`}>
              <HugeiconsIcon icon={PlusSignIcon} size={10} /> Add bullet
            </button>
          ) : (
            <p className="py-1 text-center text-[10px] font-medium text-emerald-600">Section complete</p>
          )}
          <p className="pt-1 text-center text-[10px] tabular-nums text-muted-foreground">{cur.s}: {pct}%</p>
        </div>
      </div>
    </Stage>
  );
}

/* 8. Trip expenses per person: settling clears their balance. */
export function ExpenseSplitTabs() {
  const seed = [
    { n: "You", bal: -120 },
    { n: "Asha", bal: 340 },
    { n: "Dev", bal: -220 },
  ];
  const [sel, setSel] = useState(1);
  const [rows, setRows] = useState(seed);
  const settle = () => setRows((rs) => rs.map((r, i) => (i === sel ? { ...r, bal: 0 } : r)));
  const unsettled = rows.filter((r) => r.bal !== 0).length;
  return (
    <Stage hint="Settle a person's tab: their balance zeroes and the open count drops.">
      <div className={card}>
        <div className="mb-2 flex items-center gap-1.5">
          <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-muted-foreground" />
          <p className="flex-1 text-[12px] font-semibold text-foreground">Coorg trip</p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{unsettled} open</span>
        </div>
        <TabBar uid="split" tabs={rows.map((r) => r.n)} sel={sel} setSel={setSel} counts={rows.map((r) => (r.bal === 0 ? null : 1))} />
        <div className="mt-3 text-center">
          <p className="text-[12px] font-semibold text-foreground">{rows[sel].n}</p>
          {rows[sel].bal === 0 ? (
            <p className="flex items-center justify-center gap-1 pt-1 text-[12px] font-medium text-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} /> All settled
            </p>
          ) : (
            <>
              <p className={`pt-1 text-[18px] font-bold tabular-nums ${rows[sel].bal > 0 ? "text-emerald-600" : "text-red-600"}`}>
                {rows[sel].bal > 0 ? `gets ₹${rows[sel].bal}` : `owes ₹${Math.abs(rows[sel].bal)}`}
              </p>
              <button onClick={settle} className={`${smallBtn} mt-2`}>
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} /> Settle up
              </button>
            </>
          )}
        </div>
      </div>
    </Stage>
  );
}
