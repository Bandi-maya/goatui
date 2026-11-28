"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Baby01Icon,
  Car01Icon,
  CheckmarkCircle02Icon,
  File01Icon,
  ScaleIcon,
  StarIcon,
  ToolsIcon,
  TramIcon,
} from "@hugeicons/core-free-icons";

/* Batch 55 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
/* transform-only. Every tab and every action really works.               */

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

/* 1. Anganwadi: service tabs list this week's sessions. */
export function AnganwadiTabs() {
  const services: Record<string, [string, string][]> = {
    Nutrition: [["Mon", "Hot meal + eggs"], ["Wed", "Ragi malt"], ["Fri", "Hot meal + banana"]],
    Health: [["Tue", "Weight check"], ["Thu", "Iron tablets"]],
    "Pre-school": [["Daily", "Rhymes and play"]],
  };
  const [cur, setCur] = useState("Nutrition");
  return (
    <Stage hint="Switch services to see this week's anganwadi plan.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Baby01Icon} size={13} className="text-muted-foreground" /> Anganwadi 12, Ward 5
        </p>
        <TabBar id="anga" tabs={Object.keys(services)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {services[cur].map(([d, s]) => (
                <div key={d + s} className={row}><span className="text-foreground">{d}</span><span className="text-[10px] text-muted-foreground">{s}</span></div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Court case: stage tabs show steps; check the next date. */
export function CourtCaseTabs() {
  const stages: Record<string, [string, boolean][]> = {
    Filing: [["Petition filed", true], ["Court fee paid", true]],
    Hearing: [["Notice served", true], ["First hearing", true], ["Evidence round", false]],
    Judgment: [["Final arguments", false], ["Order copy", false]],
  };
  const [cur, setCur] = useState("Hearing");
  return (
    <Stage hint="Each stage tab tracks what is done and what is next.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ScaleIcon} size={13} className="text-muted-foreground" /> Case 4821/2026
        </p>
        <TabBar id="court" tabs={Object.keys(stages)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {stages[cur].map(([s, done]) => (
                <div key={s} className={row}>
                  <span className={done ? "text-muted-foreground line-through" : "text-foreground"}>{s}</span>
                  {done && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />}
                </div>
              ))}
            </div>
            {cur === "Hearing" && <p className="pt-1.5 text-center text-[10px] font-semibold text-primary">Next date: Dec 18</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Driving test: phase tabs show tips and pass marks. */
export function DrivingTestTabs() {
  const phases: Record<string, { tips: string[]; pass: string }> = {
    Theory: { tips: ["40 MCQs on signs", "Road rules first"], pass: "32/40 to pass" },
    Yard: { tips: ["8-track and H-track", "Clutch control"], pass: "No cone touch" },
    Road: { tips: ["Real traffic round", "Mirrors every turn"], pass: "Inspector scores" },
  };
  const [cur, setCur] = useState("Yard");
  const [passed, setPassed] = useState<string[]>(["Theory"]);
  return (
    <Stage hint="Walk through test phases and mark them cleared.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Car01Icon} size={13} className="text-muted-foreground" /> DL test prep
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{passed.length}/3 cleared</span>
        </div>
        <TabBar id="dl" tabs={Object.keys(phases)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-0.5 pb-1">
              {phases[cur].tips.map((t) => (
                <p key={t} className="text-[10.5px] text-muted-foreground">- {t}</p>
              ))}
            </div>
            <div className={row}><span className="text-foreground">Pass mark</span><span className="text-[10px] font-semibold text-primary">{phases[cur].pass}</span></div>
            <button onClick={() => setPassed((p) => (p.includes(cur) ? p.filter((x) => x !== cur) : [...p, cur]))} className={`${smallBtn} mt-2 w-full justify-center ${passed.includes(cur) ? "border-primary text-primary" : ""}`}>
              {passed.includes(cur) ? "Cleared" : `Mark ${cur} cleared`}
            </button>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Insurance claim: stage tabs list documents and status. */
export function InsuranceClaimTabs() {
  const stages: Record<string, [string, string][]> = {
    Submitted: [["FIR copy", "Received"], ["Repair estimate", "Received"]],
    Verified: [["Surveyor visit", "Done"], ["Photo match", "Done"]],
    Settled: [["Amount approved", "₹18,400"], ["NEFT transfer", "Pending"]],
  };
  const [cur, setCur] = useState("Submitted");
  return (
    <Stage hint="Follow the claim through each stage tab.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={File01Icon} size={13} className="text-muted-foreground" /> Claim CL-90213
        </p>
        <TabBar id="claim" tabs={Object.keys(stages)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {stages[cur].map(([d, s]) => (
                <div key={d} className={row}>
                  <span className="text-foreground">{d}</span>
                  <span className={`text-[10px] font-semibold ${s === "Pending" ? "text-amber-600" : "text-emerald-600"}`}>{s}</span>
                </div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Job card: NREGA tabs show work days and wages. */
export function JobCardTabs() {
  const tabs: Record<string, [string, string][]> = {
    Work: [["Tank desilting", "12 days"], ["Road repair", "8 days"]],
    Wages: [["November", "₹6,800 paid"], ["October", "₹5,440 paid"]],
    Pending: [["November balance", "₹1,360 due"]],
  };
  const [cur, setCur] = useState("Work");
  return (
    <Stage hint="Check work, wages and dues on the job card.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ToolsIcon} size={13} className="text-muted-foreground" /> NREGA job card
        </p>
        <TabBar id="nrega" tabs={Object.keys(tabs)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {tabs[cur].map(([a, b]) => (
                <div key={a} className={row}>
                  <span className="text-foreground">{a}</span>
                  <span className={`text-[10px] font-semibold ${b.includes("due") ? "text-amber-600" : "text-muted-foreground"}`}>{b}</span>
                </div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Metro phases: phase tabs list stations and their status. */
export function MetroPhaseTabs() {
  const phases: Record<string, [string, string][]> = {
    "Phase 1": [["Majestic", "Open"], ["Indiranagar", "Open"]],
    "Phase 2": [["Whitefield", "Open"], ["Hebbal", "Open"]],
    "Phase 3": [["JP Nagar 6th", "2027"], ["Sarjapur Rd", "2028"]],
  };
  const [cur, setCur] = useState("Phase 3");
  return (
    <Stage hint="Track which metro stations are open or coming.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TramIcon} size={13} className="text-muted-foreground" /> Namma metro build
        </p>
        <TabBar id="metro" tabs={Object.keys(phases)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {phases[cur].map(([s, st]) => (
                <div key={s} className={row}>
                  <span className="text-foreground">{s}</span>
                  <span className={`text-[10px] font-semibold ${st === "Open" ? "text-emerald-600" : "text-amber-600"}`}>{st}</span>
                </div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Polling booth: info tabs help voters find their booth. */
export function PollingBoothTabs() {
  const tabs: Record<string, [string, string][]> = {
    "Voter list": [["Ramesh K", "Serial 118"], ["Lakshmi K", "Serial 119"]],
    Booth: [["Govt school, Room 4", "Ward 152"], ["Open", "7 AM - 6 PM"]],
    Results: [["Last election", "71% turnout"]],
  };
  const [cur, setCur] = useState("Booth");
  return (
    <Stage hint="Voter info lives behind each booth tab.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="text-muted-foreground" /> Election 2026
        </p>
        <TabBar id="poll" tabs={Object.keys(tabs)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {tabs[cur].map(([a, b]) => (
                <div key={a} className={row}><span className="text-foreground">{a}</span><span className="text-[10px] text-muted-foreground">{b}</span></div>
              ))}
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Sangeetha class: instrument tabs show batches; join one. */
export function SangeethaClassTabs() {
  const classes: Record<string, { time: string; guru: string }> = {
    Vocal: { time: "Sat 9 AM", guru: "Lalitha ma'am" },
    Veena: { time: "Sat 11 AM", guru: "Raghavan sir" },
    Mridangam: { time: "Sun 8 AM", guru: "Somu sir" },
  };
  const [cur, setCur] = useState("Vocal");
  const [joined, setJoined] = useState<string[]>([]);
  const c = classes[cur];
  return (
    <Stage hint="Pick an instrument tab and join its batch.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={StarIcon} size={13} className="text-muted-foreground" /> Sangeetha shala
        </p>
        <TabBar id="music" tabs={Object.keys(classes)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className={row}><span className="text-foreground">{c.guru}</span><span className="text-[10px] text-muted-foreground">{c.time}</span></div>
            <button onClick={() => setJoined((j) => (j.includes(cur) ? j.filter((x) => x !== cur) : [...j, cur]))} className={`${smallBtn} mt-2 w-full justify-center ${joined.includes(cur) ? "border-primary text-primary" : ""}`}>
              {joined.includes(cur) ? `Joined ${cur} - leave` : `Join ${cur} batch`}
            </button>
            <p className="pt-1.5 text-center text-[10px] text-muted-foreground">{joined.length} batch{joined.length === 1 ? "" : "es"} joined</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
