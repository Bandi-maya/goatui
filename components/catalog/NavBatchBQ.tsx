"use client";

import React, { useState } from "react";
import { motion } from "framer-motion"; // eslint-disable-line @typescript-eslint/no-unused-vars
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BoxIcon,
  DropletIcon,
  FactoryIcon,
  FlameIcon,
  JarIcon,
  SparklesIcon,
  Tree01Icon,
  TrophyIcon,
} from "@hugeicons/core-free-icons";

/* Batch 68 - Navigation. Kowalski: ease-out, selection indicators,       */
/* press scale, transform-only. Every nav item really navigates or acts.  */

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
const navRow = "flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-[11px] transition-all active:scale-[0.98]";

function NavRow({ icon, title, sub, active, onClick, badge }: { icon: React.ReactNode; title: string; sub: string; active: boolean; onClick: () => void; badge?: string }) {
  return (
    <button onClick={onClick} className={`${navRow} relative ${active ? "border-primary bg-primary/5" : "border-border"}`}>
      {active && <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-foreground">{title}</span>
        <span className="block truncate text-[9px] text-muted-foreground">{sub}</span>
      </span>
      {badge && <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold tabular-nums text-muted-foreground">{badge}</span>}
    </button>
  );
}

/* 1. Coir unit: section nav; each section logs its own bundles. */
export function CoirUnitNav() {
  const sections = [
    { n: "Fibres", sub: "retted husk, per bundle ₹40", r: 40 },
    { n: "Yarn", sub: "spun rope, per bundle ₹85", r: 85 },
    { n: "Mats", sub: "loom mats, per bundle ₹120", r: 120 },
  ];
  const [sel, setSel] = useState(0);
  const [made, setMade] = useState<number[]>([0, 0, 0]);
  return (
    <Stage hint="Pick a section and log the day's bundles.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FactoryIcon} size={13} className="text-muted-foreground" /> Coir unit
        </p>
        <div className="space-y-1">
          {sections.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={FactoryIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.sub} active={sel === i} onClick={() => setSel(i)} badge={made[i] ? `${made[i]}` : undefined} />
          ))}
        </div>
        <button onClick={() => setMade((m) => m.map((v, i) => (i === sel ? v + 1 : v)))} className={`${smallBtn} mt-2 w-full justify-center`}>Log 1 bundle of {sections[sel].n.toLowerCase()}</button>
        {made[sel] > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{made[sel]} bundle{made[sel] === 1 ? "" : "s"} {sections[sel].n.toLowerCase()} - ₹{(made[sel] * sections[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. Cashew works: grade nav; tins pack at the grade's rate. */
export function CashewWorksNav() {
  const grades = [
    { n: "W240 whole", sub: "premium, ₹720/tin", r: 720 },
    { n: "W320 whole", sub: "regular, ₹650/tin", r: 650 },
    { n: "Pieces", sub: "splits, ₹420/tin", r: 420 },
  ];
  const [sel, setSel] = useState(1);
  const [tins, setTins] = useState(0);
  return (
    <Stage hint="Choose the grade and pack the tins.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={JarIcon} size={13} className="text-muted-foreground" /> Cashew works
        </p>
        <div className="space-y-1">
          {grades.map((g, i) => (
            <NavRow key={g.n} icon={<HugeiconsIcon icon={JarIcon} size={12} className="shrink-0 text-muted-foreground" />} title={g.n} sub={g.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setTins((t) => t + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Pack 1 tin of {grades[sel].n.split(" ")[0]}</button>
        {tins > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{tins} tin{tins === 1 ? "" : "s"} {grades[sel].n.split(" ")[0]} - ₹{(tins * grades[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Timber depot: wood nav; cubic feet total at the wood's rate. */
export function TimberDepotNav() {
  const woods = [
    { n: "Teak", sub: "₹2,400/cft, seasoned", r: 2400 },
    { n: "Jack wood", sub: "₹950/cft, for doors", r: 950 },
    { n: "Neem", sub: "₹350/cft, beams", r: 350 },
  ];
  const [sel, setSel] = useState(2);
  const [cft, setCft] = useState(0);
  return (
    <Stage hint="Pick the wood and measure out the feet.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Tree01Icon} size={13} className="text-muted-foreground" /> Timber depot
        </p>
        <div className="space-y-1">
          {woods.map((w, i) => (
            <NavRow key={w.n} icon={<HugeiconsIcon icon={Tree01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={w.n} sub={w.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setCft((c) => c + 5)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 5 cft {woods[sel].n.toLowerCase()}</button>
        {cft > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{cft} cft {woods[sel].n.toLowerCase()} - ₹{(cft * woods[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Brick kiln: chamber nav; loads stack into the firing count. */
export function BrickKilnNav() {
  const chambers = [
    { n: "Chamber 1", sub: "cooling, ready Friday" },
    { n: "Chamber 2", sub: "firing now, day 3 of 6" },
    { n: "Chamber 3", sub: "empty, load next" },
  ];
  const [sel, setSel] = useState(1);
  const [loads, setLoads] = useState<number[]>([0, 0, 0]);
  return (
    <Stage hint="Track which chamber takes the next load.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FlameIcon} size={13} className="text-muted-foreground" /> Brick kiln
        </p>
        <div className="space-y-1">
          {chambers.map((c, i) => (
            <NavRow key={c.n} icon={<HugeiconsIcon icon={FlameIcon} size={12} className="shrink-0 text-muted-foreground" />} title={c.n} sub={c.sub} active={sel === i} onClick={() => setSel(i)} badge={loads[i] ? `${loads[i]} loads` : undefined} />
          ))}
        </div>
        <button onClick={() => setLoads((l) => l.map((v, i) => (i === sel ? v + 1 : v)))} className={`${smallBtn} mt-2 w-full justify-center`}>Load 1,000 bricks into {chambers[sel].n.toLowerCase()}</button>
        {loads[sel] > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{chambers[sel].n}: {loads[sel] * 1000} bricks loaded</p>}
      </div>
    </Stage>
  );
}

/* 5. Oil mill: seed nav; pressing charges by the kilo. */
export function OilMillNav() {
  const seeds = [
    { n: "Groundnut", sub: "₹6/kg pressing", r: 6 },
    { n: "Coconut", sub: "₹8/kg pressing", r: 8 },
    { n: "Sunflower", sub: "₹5/kg pressing", r: 5 },
  ];
  const [sel, setSel] = useState(0);
  const [kg, setKg] = useState(0);
  return (
    <Stage hint="Bring the seeds, pay only for pressing.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Oil mill
        </p>
        <div className="space-y-1">
          {seeds.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={DropletIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setKg((k) => k + 5)} className={`${smallBtn} mt-2 w-full justify-center`}>Press 5 kg {seeds[sel].n.toLowerCase()}</button>
        {kg > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{kg} kg {seeds[sel].n.toLowerCase()} pressed - ₹{kg * seeds[sel].r}</p>}
      </div>
    </Stage>
  );
}

/* 6. Cotton gin: lot nav; bales gin out per lot. */
export function CottonGinNav() {
  const lots = [
    { n: "Lot A - DCH", sub: "long staple, 12 quintal" },
    { n: "Lot B - Bunny", sub: "medium, 8 quintal" },
    { n: "Lot C - local", sub: "short, 5 quintal" },
  ];
  const [sel, setSel] = useState(0);
  const [bales, setBales] = useState<number[]>([0, 0, 0]);
  const total = bales.reduce((a, b) => a + b, 0);
  return (
    <Stage hint="Gin each lot into bales and count them.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BoxIcon} size={13} className="text-muted-foreground" /> Cotton gin
        </p>
        <div className="space-y-1">
          {lots.map((l, i) => (
            <NavRow key={l.n} icon={<HugeiconsIcon icon={BoxIcon} size={12} className="shrink-0 text-muted-foreground" />} title={l.n} sub={l.sub} active={sel === i} onClick={() => setSel(i)} badge={bales[i] ? `${bales[i]} bales` : undefined} />
          ))}
        </div>
        <button onClick={() => setBales((b) => b.map((v, i) => (i === sel ? v + 1 : v)))} className={`${smallBtn} mt-2 w-full justify-center`}>Gin 1 bale from {lots[sel].n.split(" - ")[0].toLowerCase()}</button>
        {total > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{total} bale{total === 1 ? "" : "s"} ginned - ₹{(total * 800).toLocaleString("en-IN")} charges</p>}
      </div>
    </Stage>
  );
}

/* 7. Welding shop: job nav; feet of weld price the job. */
export function WeldingShopNav() {
  const jobs = [
    { n: "Gate", sub: "₹180/ft fabricated", r: 180 },
    { n: "Window grill", sub: "₹120/ft fitted", r: 120 },
    { n: "Door frame", sub: "₹200/ft with hinges", r: 200 },
  ];
  const [sel, setSel] = useState(1);
  const [ft, setFt] = useState(0);
  return (
    <Stage hint="Pick the job and measure the run.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SparklesIcon} size={13} className="text-muted-foreground" /> Welding shop
        </p>
        <div className="space-y-1">
          {jobs.map((j, i) => (
            <NavRow key={j.n} icon={<HugeiconsIcon icon={SparklesIcon} size={12} className="shrink-0 text-muted-foreground" />} title={j.n} sub={j.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setFt((f) => f + 2)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 2 ft of {jobs[sel].n.toLowerCase()}</button>
        {ft > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{ft} ft {jobs[sel].n.toLowerCase()} - ₹{(ft * jobs[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 8. Kabaddi club: squad nav; joining writes you into the list. */
export function KabaddiClubNav() {
  const squads = [
    { n: "U-17 raiders", sub: "practice 6 AM, ground 1" },
    { n: "Seniors", sub: "league team, ground 2" },
    { n: "Girls squad", sub: "practice 5 PM, ground 1" },
  ];
  const [sel, setSel] = useState(0);
  const [joined, setJoined] = useState<number | null>(null);
  return (
    <Stage hint="Pick a squad and put your name in.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TrophyIcon} size={13} className="text-muted-foreground" /> Kabaddi club
        </p>
        <div className="space-y-1">
          {squads.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={TrophyIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.sub} active={sel === i} onClick={() => setSel(i)} badge={joined === i ? "You" : undefined} />
          ))}
        </div>
        <button onClick={() => setJoined(sel)} disabled={joined === sel} className={`${smallBtn} mt-2 w-full justify-center disabled:opacity-40`}>{joined === sel ? `Joined ${squads[sel].n}` : `Join ${squads[sel].n}`}</button>
        {joined !== null && <p className="pt-1 text-center text-[10px] font-bold text-primary">You are in {squads[joined].n}</p>}
      </div>
    </Stage>
  );
}
