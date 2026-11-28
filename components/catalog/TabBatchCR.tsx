"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AppleIcon,
  EyeIcon,
  HeartCheckIcon,
  HeartPulseIcon,
  MicroscopeIcon,
  StethoscopeIcon,
  TestTubeIcon,
  TestTube01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 95 - Tabs. Health tracking: layoutId pill indicator, keyed         */
/* panels, every tab switch and control really changes state.               */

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

export function LabTestTabs() {
  const [t, setT] = useState(0);
  const tests: [string, string, string][] = [["CBC blood count", "₹250", "home sample"], ["Lipid profile", "₹450", "fasting"], ["Liver function", "₹550", "fasting"]];
  const packages: [string, string, string][] = [["Basic 30 tests", "₹799", "report in 24h"], ["Full body 60", "₹1,499", "with ECG"], ["Senior citizen", "₹1,999", "with doctor call"]];
  const reports = [["Nov 25", "CBC report", "ready"], ["Nov 20", "Lipid report", "ready"], ["Nov 12", "Sugar report", "viewed"]];
  return (
    <Stage hint="Tests and packages really book; reports swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={TestTubeIcon} size={14} />Diagnostic lab</div>
        <TabBar id="lab" tabs={["Tests", "Packages", "Reports"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={tests} label="Booked" />}
            {t === 1 && <BookRows rows={packages} label="Booked" />}
            {t === 2 && reports.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function DentalCareTabs() {
  const [t, setT] = useState(0);
  const services: [string, string, string][] = [["Cleaning", "₹600", "30 min"], ["Filling", "₹900", "per tooth"], ["Root canal", "₹3,500", "2 sittings"]];
  const visits = [["Dec 2", "Cleaning", "10 AM"], ["Dec 9", "Filling review", "11 AM"], ["Dec 16", "X-ray", "9 AM"]];
  const care = [["Brush", "twice daily", "soft bristles"], ["Floss", "once daily", "night"], ["Rinse", "after sweets", "salt water"]];
  return (
    <Stage hint="Dental services really book; visits and care tips swap.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={StethoscopeIcon} size={14} />Dental clinic</div>
        <TabBar id="dental" tabs={["Services", "Visits", "Care"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={services} label="Booked" />}
            {t === 1 && visits.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && care.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function EyeCheckTabs() {
  const [t, setT] = useState(0);
  const [power, setPower] = useState(1.0);
  const tests: [string, string, string][] = [["Vision test", "Free", "5 min"], ["Computer check", "₹200", "auto refract"], ["Retina scan", "₹800", "dilated"]];
  const lenses = [["Single vision", "₹800", "with frame"], ["Progressive", "₹3,200", "with frame"], ["Blue cut", "₹1,500", "computer use"]];
  const history = [["2025", "-1.25 both eyes", "stable"], ["2023", "-1.00 both eyes", "changed"], ["2021", "-0.75 both eyes", "first pair"]];
  return (
    <Stage hint="Tests really book; the power slider adjusts the reading.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={EyeIcon} size={14} />Eye check-up</div>
        <TabBar id="eye" tabs={["Tests", "Lenses", "History"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={tests} label="Booked" />}
            {t === 1 && lenses.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && (
              <>
                {history.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Trial power</span>
                  <input type="range" min={0} max={4} step={0.25} value={power} onChange={(e) => setPower(Number(e.target.value))} className="w-24 accent-current" />
                  <span className="font-semibold">-{power.toFixed(2)} D</span>
                </div>
              </>
            )}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function BpMonitorTabs() {
  const [t, setT] = useState(0);
  const [sys, setSys] = useState(120);
  const readings = [["Morning", "118/76", "normal"], ["Evening", "126/82", "normal"], ["Night", "132/88", "watch"]];
  const meds = [["Amlodipine", "5 mg", "morning"], ["Telmisartan", "40 mg", "night"], ["Aspirin", "75 mg", "after food"]];
  const tips = [["Salt", "under 5 g/day", "strict"], ["Walk", "30 min", "daily"], ["Check BP", "twice a week", "same time"]];
  return (
    <Stage hint="The cuff simulator slider changes the reading for real.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={HeartPulseIcon} size={14} />BP monitor</div>
        <TabBar id="bp" tabs={["Readings", "Medicines", "Advice"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && (
              <>
                {readings.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Simulate</span>
                  <input type="range" min={90} max={180} value={sys} onChange={(e) => setSys(Number(e.target.value))} className="w-24 accent-current" />
                  <span className="font-semibold">{sys}/{Math.round(sys * 0.65)}</span>
                </div>
              </>
            )}
            {t === 1 && meds.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && tips.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function SugarTrackTabs() {
  const [t, setT] = useState(0);
  const [level, setLevel] = useState(110);
  const log = [["Fasting", "104 mg/dL", "good"], ["After lunch", "142 mg/dL", "ok"], ["Bedtime", "118 mg/dL", "good"]];
  const diet = [["Ragi mudde", "allowed", "small ball"], ["White rice", "limit", "one cup"], ["Sweets", "avoid", "festival only"]];
  const checks = [["HbA1c", "every 3 months", "due Dec 15"], ["Eye check", "yearly", "done"], ["Foot check", "monthly", "self"]];
  return (
    <Stage hint="The glucose slider moves the reading for real.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={AppleIcon} size={14} />Sugar tracker</div>
        <TabBar id="sugar" tabs={["Log", "Diet", "Checks"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && (
              <>
                {log.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Meter</span>
                  <input type="range" min={70} max={300} value={level} onChange={(e) => setLevel(Number(e.target.value))} className="w-24 accent-current" />
                  <span className="font-semibold">{level} mg/dL</span>
                </div>
              </>
            )}
            {t === 1 && diet.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && checks.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function ThyroidPanelTabs() {
  const [t, setT] = useState(0);
  const tests: [string, string, string][] = [["TSH only", "₹300", "fasting not needed"], ["T3 T4 TSH", "₹600", "full panel"], ["With antibodies", "₹1,200", "detailed"]];
  const results = [["TSH", "3.2 mIU/L", "normal"], ["T4", "1.1 ng/dL", "normal"], ["T3", "110 ng/dL", "normal"]];
  const meds = [["Thyroxine", "50 mcg", "empty stomach"], ["Gap", "30 min", "before coffee"], ["Retest", "6 weeks", "after dose change"]];
  return (
    <Stage hint="Thyroid tests really book; results and meds swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={TestTube01Icon} size={14} />Thyroid panel</div>
        <TabBar id="thyroid" tabs={["Tests", "Results", "Medication"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={tests} label="Booked" />}
            {t === 1 && results.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && meds.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function HealthCheckupTabs() {
  const [t, setT] = useState(0);
  const packs: [string, string, string][] = [["Basic checkup", "₹999", "25 tests"], ["Executive", "₹2,499", "55 tests"], ["Master checkup", "₹4,999", "with scans"]];
  const slots = [["Dec 1", "7 AM slot", "fasting"], ["Dec 2", "8 AM slot", "fasting"], ["Dec 3", "9 AM slot", "fasting"]];
  const prep = [["Fasting", "10-12 hours", "water allowed"], ["No alcohol", "48 hours", "before test"], ["Carry", "old reports", "and ID"]];
  return (
    <Stage hint="Checkup packs really book; slots and prep swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={HeartCheckIcon} size={14} />Annual health checkup</div>
        <TabBar id="checkup" tabs={["Packages", "Slots", "Prepare"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={packs} label="Booked" />}
            {t === 1 && slots.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && prep.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function ScanBookingTabs() {
  const [t, setT] = useState(0);
  const scans: [string, string, string][] = [["X-ray chest", "₹350", "walk-in"], ["Ultrasound", "₹900", "full bladder"], ["MRI brain", "₹5,500", "with contrast"]];
  const slots = [["Today 4 PM", "X-ray only", "open"], ["Tomorrow 9 AM", "ultrasound", "open"], ["Dec 5 11 AM", "MRI", "open"]];
  const prep = [["X-ray", "no metal", "remove chain"], ["Ultrasound", "drink 1L water", "1 hour before"], ["MRI", "no implants", "inform staff"]];
  return (
    <Stage hint="Scans really book; slots and prep notes swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={MicroscopeIcon} size={14} />Scan center</div>
        <TabBar id="scan" tabs={["Scans", "Slots", "Prepare"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={scans} label="Booked" />}
            {t === 1 && slots.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && prep.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
