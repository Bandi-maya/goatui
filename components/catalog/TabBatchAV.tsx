"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book01Icon,
  CheckmarkCircle02Icon,
  ChefHatIcon,
  Message01Icon,
  PackageIcon,
  StethoscopeIcon,
  Ticket01Icon,
  TradeUpIcon,
} from "@hugeicons/core-free-icons";

/* Batch 47 - Tabs. Kowalski: layoutId pill indicator, keyed panels,      */
/* ease-out, transform-only. Every tab switch and every action works.     */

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
const row = "flex items-center justify-between rounded-lg border border-border px-2 py-1.5 text-[11px]";

function TabBar({ id, tabs, cur, set }: { id: string; tabs: string[]; cur: string; set: (t: string) => void }) {
  return (
    <div className="mb-2 flex rounded-full border border-border bg-muted/50 p-0.5">
      {tabs.map((t) => (
        <button key={t} onClick={() => set(t)} className="relative flex-1 rounded-full px-1 py-1 text-[9.5px] font-medium transition-colors">
          {cur === t && <motion.span layoutId={`pill-${id}`} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-card shadow-sm" />}
          <span className={`relative z-10 ${cur === t ? "text-foreground" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function Panel({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div key={k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

/* 1. Exam results: term tabs swap the marks card and the grade. */
export function ExamResultTabs() {
  const terms: Record<string, { m: [string, number][]; }> = {
    "Term 1": { m: [["Maths", 78], ["Science", 84], ["English", 71]] },
    "Term 2": { m: [["Maths", 88], ["Science", 81], ["English", 79]] },
    "Final": { m: [["Maths", 91], ["Science", 89], ["English", 85]] },
  };
  const [cur, setCur] = useState("Term 1");
  const t = terms[cur];
  const avg = Math.round(t.m.reduce((s, x) => s + x[1], 0) / t.m.length);
  return (
    <Stage hint="Switch terms: marks and average recalculate.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book01Icon} size={13} className="text-muted-foreground" /> Aarav, class 8
        </p>
        <TabBar id="exam" tabs={Object.keys(terms)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {t.m.map(([s, v]) => (
                <div key={s} className={row}><span className="text-foreground">{s}</span><span className="font-bold tabular-nums text-foreground">{v}</span></div>
              ))}
            </div>
            <p className="pt-2 text-center text-[10.5px] text-muted-foreground">Average <span className="font-bold text-primary">{avg}%</span> - grade {avg >= 85 ? "A" : avg >= 75 ? "B+" : "B"}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Mandi prices: crop tabs list market rates, best is highlighted. */
export function FarmMarketTabs() {
  const crops: Record<string, [string, number][]> = {
    Tomato: [["Kolar mandi", 18], ["Hoskote", 22], ["City market", 26]],
    Onion: [["Kolar mandi", 31], ["Hoskote", 28], ["City market", 35]],
    Potato: [["Kolar mandi", 14], ["Hoskote", 16], ["City market", 19]],
  };
  const [cur, setCur] = useState("Tomato");
  const best = Math.max(...crops[cur].map((x) => x[1]));
  return (
    <Stage hint="Pick a crop: the best-paying mandi is marked.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TradeUpIcon} size={13} className="text-muted-foreground" /> Today's mandi rates
        </p>
        <TabBar id="mandi" tabs={Object.keys(crops)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {crops[cur].map(([m, p]) => (
                <div key={m} className={`${row} ${p === best ? "border-emerald-500 bg-emerald-500/5" : ""}`}>
                  <span className="text-foreground">{m}</span>
                  <span className="font-bold tabular-nums text-foreground">₹{p}/kg {p === best && <span className="text-[8.5px] font-semibold text-emerald-600"> BEST</span>}</span>
                </div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Clinic doctors: doctor tabs show slots; booking takes one. */
export function ClinicDoctorTabs() {
  const docs: Record<string, { spec: string }> = {
    "Dr. Rao": { spec: "General" }, "Dr. Fatima": { spec: "Skin" }, "Dr. Iyer": { spec: "Dental" },
  };
  const [cur, setCur] = useState("Dr. Rao");
  const [slots, setSlots] = useState<Record<string, string[]>>({ "Dr. Rao": ["11 AM", "1 PM", "5 PM"], "Dr. Fatima": ["12 PM", "4 PM"], "Dr. Iyer": ["10 AM", "3 PM"] });
  const book = (s: string) => setSlots((x) => ({ ...x, [cur]: x[cur].filter((t) => t !== s) }));
  return (
    <Stage hint="Each doctor has live slots; booking takes one away.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={StethoscopeIcon} size={13} className="text-muted-foreground" /> Sunrise clinic
        </p>
        <TabBar id="clinic" tabs={Object.keys(docs)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <p className="pb-1 text-[10px] text-muted-foreground">{docs[cur].spec} - today</p>
            <div className="flex flex-wrap gap-1">
              {(slots[cur] || []).map((s) => (
                <button key={s} onClick={() => book(s)} className={smallBtn}>{s}</button>
              ))}
              {(slots[cur] || []).length === 0 && <p className="text-[10px] text-muted-foreground">Fully booked for today</p>}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Kannada class: topic tabs list phrases; mark them practiced. */
export function KannadaClassTabs() {
  const topics: Record<string, [string, string][]> = {
    Greetings: [["Namaskara", "Hello"], ["Hegiddira?", "How are you?"]],
    Market: [["EshTu?", "How much?"], ["Tumba duddu", "Too much money"]],
    Bus: [["Majestic ge?", "To Majestic?"], ["Illi nillisi", "Stop here"]],
  };
  const [cur, setCur] = useState("Greetings");
  const [done, setDone] = useState<string[]>([]);
  return (
    <Stage hint="Tap a phrase when you have practiced it out loud.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Message01Icon} size={13} className="text-muted-foreground" /> Learn Kannada
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{done.length} practiced</span>
        </div>
        <TabBar id="kannada" tabs={Object.keys(topics)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {topics[cur].map(([k, en]) => (
                <button key={k} onClick={() => setDone((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]))} className={`${row} w-full ${done.includes(k) ? "border-emerald-500" : ""}`}>
                  <span className="text-left text-foreground">{k} <span className="block text-[9px] text-muted-foreground">{en}</span></span>
                  {done.includes(k) && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="shrink-0 text-emerald-600" />}
                </button>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Milk delivery: week tabs show litres; pause a day. */
export function MilkDeliveryTabs() {
  const weeks: Record<string, string[]> = { "This week": ["Mon", "Tue", "Wed", "Thu", "Fri"], "Next week": ["Mon", "Tue", "Wed", "Thu", "Fri"] };
  const [cur, setCur] = useState("This week");
  const [paused, setPaused] = useState<string[]>([]);
  const key = (d: string) => `${cur}-${d}`;
  const live = weeks[cur].filter((d) => !paused.includes(key(d)));
  return (
    <Stage hint="Pause the days you are away; the litre total follows.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Nandini daily
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{live.length} L this week</span>
        </div>
        <TabBar id="milk" tabs={Object.keys(weeks)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="flex flex-wrap gap-1">
              {weeks[cur].map((d) => (
                <button key={d} onClick={() => setPaused((p) => (p.includes(key(d)) ? p.filter((x) => x !== key(d)) : [...p, key(d)]))} className={`${smallBtn} ${paused.includes(key(d)) ? "opacity-40 line-through" : ""}`}>{d}</button>
              ))}
            </div>
            <p className="pt-2 text-center text-[10px] text-muted-foreground">1 litre a day, ₹54/L</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Street food walk: area tabs list dishes; mark the ones tried. */
export function StreetFoodTabs() {
  const areas: Record<string, [string, number][]> = {
    "VV Puram": [["Gobi manchurian", 60], ["Akki rotti", 50], ["Gulkand ice cream", 80]],
    "Frazer Town": ["Shawarma", "Phirni"].map((n, i) => [n, [90, 60][i]] as [string, number]),
    "Shivajinagar": [["Kebab roll", 110], ["Suleimani chai", 15]],
  };
  const [cur, setCur] = useState("VV Puram");
  const [tried, setTried] = useState<string[]>([]);
  return (
    <Stage hint="Tick off each dish as the food walk goes on.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={ChefHatIcon} size={13} className="text-muted-foreground" /> Bengaluru food walk
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{tried.length} tried</span>
        </div>
        <TabBar id="food" tabs={Object.keys(areas)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {areas[cur].map(([n, p]) => (
                <button key={n} onClick={() => setTried((t) => (t.includes(n) ? t.filter((x) => x !== n) : [...t, n]))} className={`${row} w-full ${tried.includes(n) ? "border-emerald-500" : ""}`}>
                  <span className={`text-foreground ${tried.includes(n) ? "line-through opacity-60" : ""}`}>{n}</span>
                  <span className="tabular-nums text-muted-foreground">₹{p}</span>
                </button>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Bus pass: pass-type tabs show price and validity; apply. */
export function BusPassTabs() {
  const passes: Record<string, { price: number; valid: string }> = {
    Student: { price: 550, valid: "3 months, school route" },
    Regular: { price: 1050, valid: "1 month, all routes" },
    Senior: { price: 400, valid: "6 months, off-peak" },
  };
  const [cur, setCur] = useState("Regular");
  const [applied, setApplied] = useState<string | null>(null);
  const p = passes[cur];
  return (
    <Stage hint="Compare pass types, then apply for one.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Ticket01Icon} size={13} className="text-muted-foreground" /> BMTC bus pass
        </p>
        <TabBar id="pass" tabs={Object.keys(passes)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <p className="py-1 text-center text-[16px] font-bold tabular-nums text-foreground">₹{p.price}</p>
            <p className="pb-2 text-center text-[10px] text-muted-foreground">{p.valid}</p>
            <button onClick={() => setApplied(cur)} className={`${smallBtn} w-full justify-center`}>{applied === cur ? "Application sent" : `Apply for ${cur} pass`}</button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Puja list: festival tabs list samagri; tick what is bought. */
export function PujaSamagriTabs() {
  const fests: Record<string, string[]> = {
    Diwali: ["Diyas x12", "Rangoli colours", "Camphor", "Sweets"],
    Ganesh: ["Modak mould", "Red flowers", "Durva grass"],
    Ugadi: ["Neem flowers", "Jaggery", "Mango leaves"],
  };
  const [cur, setCur] = useState("Diwali");
  const [got, setGot] = useState<string[]>([]);
  const total = fests[cur].length;
  const doneHere = fests[cur].filter((i) => got.includes(i)).length;
  return (
    <Stage hint="Tick off samagri as you buy it; the counter tracks.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="text-muted-foreground" /> Puja samagri
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{doneHere}/{total} bought</span>
        </div>
        <TabBar id="puja" tabs={Object.keys(fests)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {fests[cur].map((i) => (
                <button key={i} onClick={() => setGot((g) => (g.includes(i) ? g.filter((x) => x !== i) : [...g, i]))} className={`${row} w-full ${got.includes(i) ? "border-emerald-500" : ""}`}>
                  <span className={`text-foreground ${got.includes(i) ? "line-through opacity-60" : ""}`}>{i}</span>
                  {got.includes(i) && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />}
                </button>
              ))}
            </div>
            {doneHere === total && <p className="pt-2 text-center text-[10px] font-semibold text-emerald-600">List complete</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
