"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Baby01Icon,
  Car01Icon,
  ChefHatIcon,
  CleaningBucketIcon,
  Dumbbell01Icon,
  HeartCheckIcon,
  SteeringIcon,
  StethoscopeIcon,
} from "@hugeicons/core-free-icons";

/* Batch 91 - Tabs. Household help scheduling: layoutId pill indicator,    */
/* keyed panels, every tab switch and control really changes state.        */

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

function TabBar({ id, tabs, active, onPick }: { id: string; tabs: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div className="flex w-full max-w-[280px] gap-1 rounded-lg border border-border bg-muted/50 p-1">
      {tabs.map((t, i) => (
        <button key={t} onClick={() => onPick(i)} className="relative flex-1 rounded-md px-2 py-1 text-[10px] font-medium">
          {active === i && (
            <motion.span layoutId={id} className="absolute inset-0 rounded-md bg-card shadow-sm" transition={{ duration: 0.22, ease: EASE_OUT }} />
          )}
          <span className={`relative ${active === i ? "text-foreground" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function Panel({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div
      key={k}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className="w-full max-w-[280px] rounded-xl border border-border bg-card p-3 text-card-foreground"
    >
      {children}
    </motion.div>
  );
}

function Row({ a, b, c }: { a: string; b: string; c?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
      <span className="font-medium">{a}</span>
      <span className="text-muted-foreground">{b}</span>
      {c && <span className="font-semibold">{c}</span>}
    </div>
  );
}

/* Bookable rows: each row's button really toggles a booked state. */
function BookRows({ rows, label }: { rows: [string, string, string][]; label: string }) {
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <>
      {rows.map(([a, b, c]) => (
        <div key={a} className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
          <span className="font-medium">{a}</span>
          <span className="text-muted-foreground">{c}</span>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => setBooked(booked === a ? null : a)}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${booked === a ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
          >
            {booked === a ? label : b}
          </motion.button>
        </div>
      ))}
    </>
  );
}

export function MaidScheduleTabs() {
  const [t, setT] = useState(0);
  const slots: [string, string, string][] = [["Morning 7 AM", "₹3,000/mo", "sweep + mop"], ["Evening 5 PM", "₹2,500/mo", "mop only"], ["Sunday deep", "₹400/visit", "bathrooms"]];
  const extras: [string, string, string][] = [["Utensils", "+₹800/mo", "twice a day"], ["Dusting", "+₹500/mo", "weekly"], ["Balcony", "+₹300/mo", "daily"]];
  const leave = [["Dec 4", "Festival leave", "informed"], ["Dec 24", "Village trip", "backup ready"], ["Jan 1", "Holiday", "paid leave"]];
  return (
    <Stage hint="Slots and extras really book; leave tab is read-only.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={CleaningBucketIcon} size={14} />Maid schedule</div>
        <TabBar id="maid" tabs={["Slots", "Extras", "Leave"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={slots} label="Booked" />}
            {t === 1 && <BookRows rows={extras} label="Added" />}
            {t === 2 && leave.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CookServiceTabs() {
  const [t, setT] = useState(0);
  const plans: [string, string, string][] = [["Lunch only", "₹4,000/mo", "2 dishes"], ["Lunch + dinner", "₹6,500/mo", "4 dishes"], ["Full day", "₹9,000/mo", "live-in"]];
  const cuisine: [string, string, string][] = [["South Indian", "included", "default"], ["North Indian", "+₹500/mo", "roti sabzi"], ["Continental", "+₹1,200/mo", "weekends"]];
  const trial = [["Dec 1", "Trial meal", "done"], ["Dec 3", "Family tasting", "done"], ["Dec 5", "Final confirm", "pending"]];
  return (
    <Stage hint="Plans and cuisines really book with per-row state.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={ChefHatIcon} size={14} />Cook service</div>
        <TabBar id="cook" tabs={["Plans", "Cuisine", "Trials"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={plans} label="Booked" />}
            {t === 1 && <BookRows rows={cuisine} label="Chosen" />}
            {t === 2 && trial.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function DriverDutyTabs() {
  const [t, setT] = useState(0);
  const duty: [string, string, string][] = [["School drop", "₹4,500/mo", "7 AM run"], ["Office commute", "₹7,000/mo", "9 to 6"], ["Outstation", "₹1,500/day", "with meals"]];
  const fuel = [["Petrol fill", "₹3,200", "Nov 24"], ["Car wash", "₹300", "Nov 20"], ["Tyre air", "Free", "Nov 18"]];
  const docs = [["License", "valid till 2031", "verified"], ["Police check", "done 2024", "clear"], ["Insurance", "renewed", "active"]];
  return (
    <Stage hint="Duty types really book; fuel and docs swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={SteeringIcon} size={14} />Driver duty</div>
        <TabBar id="driver" tabs={["Duty", "Expenses", "Documents"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={duty} label="Booked" />}
            {t === 1 && fuel.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && docs.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CarWashTabs() {
  const [t, setT] = useState(0);
  const [done, setDone] = useState(false);
  const plans: [string, string, string][] = [["Exterior only", "₹250/wash", "weekly"], ["Interior + exterior", "₹450/wash", "weekly"], ["Monthly plan", "₹1,200/mo", "4 washes"]];
  const addons: [string, string, string][] = [["Wax polish", "+₹600", "quarterly"], ["Engine wash", "+₹350", "on request"], ["Seat shampoo", "+₹800", "deep clean"]];
  const history = [["Nov 24", "Interior + exterior", "done"], ["Nov 17", "Exterior only", "done"], ["Nov 10", "Monthly plan wash 3", "done"]];
  return (
    <Stage hint="Plans and add-ons really book; the wash switch flips state.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Car01Icon} size={14} />Car wash at doorstep</div>
        <TabBar id="carwash" tabs={["Plans", "Add-ons", "History"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={plans} label="Booked" />}
            {t === 1 && <BookRows rows={addons} label="Added" />}
            {t === 2 && (
              <>
                {history.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Next wash</span>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setDone(!done)}
                    className={`rounded px-2 py-0.5 text-[10px] font-semibold ${done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                  >
                    {done ? "Marked done" : "Mark done"}
                  </motion.button>
                </div>
              </>
            )}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function BabysitterTabs() {
  const [t, setT] = useState(0);
  const slots: [string, string, string][] = [["Weekday evening", "₹250/hr", "4 to 8 PM"], ["Weekend day", "₹300/hr", "9 AM to 5 PM"], ["Overnight", "₹2,500/night", "with meals"]];
  const certs = [["First aid", "certified", "2025"], ["Early care", "diploma", "2023"], ["References", "3 families", "verified"]];
  const notes = [["Aarav", "sleeps by 9 PM", "no TV after 8"], ["Milk", "warm, 150 ml", "bedtime"], ["Allergy", "no peanuts", "strict"]];
  return (
    <Stage hint="Slots really book; certs and care notes swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Baby01Icon} size={14} />Babysitter booking</div>
        <TabBar id="sitter" tabs={["Slots", "Credentials", "Care notes"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={slots} label="Booked" />}
            {t === 1 && certs.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && notes.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function ElderCareTabs() {
  const [t, setT] = useState(0);
  const care: [string, string, string][] = [["Companion visit", "₹400/visit", "2 hours"], ["Medication help", "₹5,000/mo", "daily"], ["Full-time aide", "₹18,000/mo", "day shift"]];
  const meds = [["8 AM", "BP tablet", "after breakfast"], ["1 PM", "Sugar tablet", "before lunch"], ["9 PM", "Calcium", "with milk"]];
  const vitals = [["BP", "128/84", "Nov 26"], ["Sugar", "112 fasting", "Nov 25"], ["Weight", "64 kg", "Nov 20"]];
  return (
    <Stage hint="Care plans really book; meds and vitals swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={HeartCheckIcon} size={14} />Elder care</div>
        <TabBar id="elder" tabs={["Care plans", "Medicines", "Vitals"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={care} label="Booked" />}
            {t === 1 && meds.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && vitals.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function NurseVisitTabs() {
  const [t, setT] = useState(0);
  const visits: [string, string, string][] = [["Injection visit", "₹350/visit", "with disposables"], ["Dressing change", "₹500/visit", "sterile kit"], ["12-hour shift", "₹1,800/shift", "day or night"]];
  const team = [["Anitha", "GNM, 6 yrs", "available"], ["Ravi Kumar", "BSc nursing", "available"], ["Fatima", "ICU trained", "on leave"]];
  const schedule = [["Nov 28", "Dressing change", "10 AM"], ["Nov 30", "Dressing change", "10 AM"], ["Dec 2", "Review call", "phone"]];
  return (
    <Stage hint="Visit types really book; team and schedule swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={StethoscopeIcon} size={14} />Nurse home visit</div>
        <TabBar id="nurse" tabs={["Visits", "Team", "Schedule"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={visits} label="Booked" />}
            {t === 1 && team.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && schedule.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function PhysioVisitTabs() {
  const [t, setT] = useState(0);
  const [reps, setReps] = useState(0);
  const sessions: [string, string, string][] = [["Back pain", "₹600/session", "45 min"], ["Post-surgery", "₹800/session", "1 hour"], ["Sports injury", "₹700/session", "50 min"]];
  const plan = [["Week 1", "3 sessions", "assessment"], ["Week 2-4", "2 sessions/wk", "strengthening"], ["Week 5+", "1 session/wk", "maintenance"]];
  const exercise = [["Knee bends", "3 x 10", "morning"], ["Shoulder rolls", "2 x 15", "evening"], ["Core hold", "30 sec x 3", "daily"]];
  return (
    <Stage hint="Sessions really book; the rep counter really counts.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Dumbbell01Icon} size={14} />Physio at home</div>
        <TabBar id="physio" tabs={["Sessions", "Plan", "Exercises"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={sessions} label="Booked" />}
            {t === 1 && plan.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && (
              <>
                {exercise.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Today's reps</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setReps(Math.max(0, reps - 1))} className="rounded border border-border px-1.5 py-0.5 text-[10px] active:scale-95">-</button>
                    <span className="w-4 text-center font-semibold">{reps}</span>
                    <button onClick={() => setReps(reps + 1)} className="rounded border border-border px-1.5 py-0.5 text-[10px] active:scale-95">+</button>
                  </div>
                  <span className="font-semibold">{reps >= 30 ? "Target met" : "Target 30"}</span>
                </div>
              </>
            )}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
