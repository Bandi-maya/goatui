"use client";

import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CookieIcon,
  CraneIcon,
  FireIcon,
  MusicNote02Icon,
  ShoppingBasket01Icon,
  SodaCanIcon,
  TractorIcon,
  UtensilsIcon,
} from "@hugeicons/core-free-icons";

/* Batch 80 - Navigation. Kowalski: ease-out, selection indicators,       */
/* press scale, transform-only. Every nav item really navigates or acts.  */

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

/* 1. Harvester rent: machine nav; acres total the cutting bill. */
export function HarvesterRentNav() {
  const machines = [
    { n: "Combine harvester", sub: "₹2,500/acre, paddy", r: 2500 },
    { n: "Mini harvester", sub: "₹1,800/acre, ragi", r: 1800 },
    { n: "Reaper", sub: "₹1,200/acre, wheat", r: 1200 },
  ];
  const [sel, setSel] = useState(0);
  const [acres, setAcres] = useState(0);
  return (
    <Stage hint="Pick the machine and cut the acres.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TractorIcon} size={13} className="text-muted-foreground" /> Harvester rent
        </p>
        <div className="space-y-1">
          {machines.map((m, i) => (
            <NavRow key={m.n} icon={<HugeiconsIcon icon={TractorIcon} size={12} className="shrink-0 text-muted-foreground" />} title={m.n} sub={m.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setAcres((a) => a + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Cut 1 acre with {machines[sel].n}</button>
        {acres > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{acres} acre{acres === 1 ? "" : "s"} {machines[sel].n} - ₹{(acres * machines[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. JCB rent: machine nav; hours total the digging bill. */
export function JcbRentNav() {
  const machines = [
    { n: "JCB 3DX", sub: "₹900/hr, pit and trench", r: 900 },
    { n: "Mini excavator", sub: "₹700/hr, narrow lanes", r: 700 },
    { n: "Rock breaker", sub: "₹1,200/hr, hard rock", r: 1200 },
  ];
  const [sel, setSel] = useState(0);
  const [hrs, setHrs] = useState(0);
  return (
    <Stage hint="Pick the machine and book the hours.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CraneIcon} size={13} className="text-muted-foreground" /> JCB rent
        </p>
        <div className="space-y-1">
          {machines.map((m, i) => (
            <NavRow key={m.n} icon={<HugeiconsIcon icon={CraneIcon} size={12} className="shrink-0 text-muted-foreground" />} title={m.n} sub={m.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setHrs((h) => h + 2)} className={`${smallBtn} mt-2 w-full justify-center`}>Book {machines[sel].n} for 2 hrs</button>
        {hrs > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{hrs} hrs {machines[sel].n} - ₹{(hrs * machines[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Mess hall: meal nav; plates add to the day book. */
export function MessHallNav() {
  const meals = [
    { n: "Breakfast", sub: "₹40, idli + dosa", r: 40 },
    { n: "Afternoon meals", sub: "₹70, ragi mudde", r: 70 },
    { n: "Night mess", sub: "₹60, chapati + rice", r: 60 },
  ];
  const [sel, setSel] = useState(1);
  const [plates, setPlates] = useState(0);
  return (
    <Stage hint="Pick the meal and serve the plates.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UtensilsIcon} size={13} className="text-muted-foreground" /> Mess hall
        </p>
        <div className="space-y-1">
          {meals.map((m, i) => (
            <NavRow key={m.n} icon={<HugeiconsIcon icon={UtensilsIcon} size={12} className="shrink-0 text-muted-foreground" />} title={m.n} sub={m.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setPlates((p) => p + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Serve 1 plate of {meals[sel].n}</button>
        {plates > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{plates} plate{plates === 1 ? "" : "s"} {meals[sel].n} - ₹{(plates * meals[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Orchestra: program nav; evenings book out. */
export function OrchestraNav() {
  const programs = [
    { n: "Light music", sub: "₹15,000/evening, 6 artists", r: 15000 },
    { n: "Dollu kunitha", sub: "₹10,000/evening, troupe", r: 10000 },
    { n: "Film songs", sub: "₹12,000/evening, karaoke", r: 12000 },
  ];
  const [sel, setSel] = useState(0);
  const [evenings, setEvenings] = useState(0);
  return (
    <Stage hint="Pick the program and book the evening.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MusicNote02Icon} size={13} className="text-muted-foreground" /> Orchestra
        </p>
        <div className="space-y-1">
          {programs.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={MusicNote02Icon} size={12} className="shrink-0 text-muted-foreground" />} title={p.n} sub={p.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setEvenings((e) => e + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Book 1 evening of {programs[sel].n}</button>
        {evenings > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{evenings} evening{evenings === 1 ? "" : "s"} {programs[sel].n} - ₹{(evenings * programs[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 5. Cane juice: glass nav; glasses press out. */
export function CaneJuiceNav() {
  const glasses = [
    { n: "Small glass", sub: "₹20, no ice", r: 20 },
    { n: "Jumbo glass", sub: "₹30, crushed ice", r: 30 },
    { n: "Ginger mix", sub: "₹25, lime + ginger", r: 25 },
  ];
  const [sel, setSel] = useState(1);
  const [count, setCount] = useState(0);
  return (
    <Stage hint="Pick the glass and press the cane.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SodaCanIcon} size={13} className="text-muted-foreground" /> Cane juice
        </p>
        <div className="space-y-1">
          {glasses.map((g, i) => (
            <NavRow key={g.n} icon={<HugeiconsIcon icon={SodaCanIcon} size={12} className="shrink-0 text-muted-foreground" />} title={g.n} sub={g.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setCount((c) => c + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Press 1 {glasses[sel].n}</button>
        {count > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{count} {glasses[sel].n} pressed - ₹{(count * glasses[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. Papad unit: kind nav; kilos pack out. */
export function PapadUnitNav() {
  const kinds = [
    { n: "Urad papad", sub: "₹220/kg, hand-rolled", r: 220 },
    { n: "Rice papad", sub: "₹180/kg, sun-dried", r: 180 },
    { n: "Sabudana papad", sub: "₹240/kg, fryums", r: 240 },
  ];
  const [sel, setSel] = useState(0);
  const [kg, setKg] = useState(0);
  return (
    <Stage hint="Pick the papad and pack the kilos.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CookieIcon} size={13} className="text-muted-foreground" /> Papad unit
        </p>
        <div className="space-y-1">
          {kinds.map((k, i) => (
            <NavRow key={k.n} icon={<HugeiconsIcon icon={CookieIcon} size={12} className="shrink-0 text-muted-foreground" />} title={k.n} sub={k.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setKg((k) => k + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Pack 1 kg of {kinds[sel].n}</button>
        {kg > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{kg} kg {kinds[sel].n} - ₹{(kg * kinds[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Agarbathi unit: scent nav; packs roll out. */
export function AgarbathiUnitNav() {
  const scents = [
    { n: "Sandal", sub: "₹25/pack, 20 sticks", r: 25 },
    { n: "Jasmine", sub: "₹20/pack, mogra", r: 20 },
    { n: "Rose", sub: "₹15/pack, daily puja", r: 15 },
  ];
  const [sel, setSel] = useState(0);
  const [packs, setPacks] = useState(0);
  return (
    <Stage hint="Pick the scent and roll the packs.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FireIcon} size={13} className="text-muted-foreground" /> Agarbathi unit
        </p>
        <div className="space-y-1">
          {scents.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={FireIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setPacks((p) => p + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Roll 1 pack of {scents[sel].n}</button>
        {packs > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{packs} pack{packs === 1 ? "" : "s"} {scents[sel].n} - ₹{(packs * scents[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 8. Basket weaver: weave nav; baskets stack up. */
export function BasketWeaverNav() {
  const weaves = [
    { n: "Bamboo basket", sub: "₹80, market size", r: 80 },
    { n: "Winnowing tray", sub: "₹120, grain sieve", r: 120 },
    { n: "Storage hamper", sub: "₹250, with lid", r: 250 },
  ];
  const [sel, setSel] = useState(0);
  const [baskets, setBaskets] = useState(0);
  return (
    <Stage hint="Pick the weave and stack the baskets.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ShoppingBasket01Icon} size={13} className="text-muted-foreground" /> Basket weaver
        </p>
        <div className="space-y-1">
          {weaves.map((w, i) => (
            <NavRow key={w.n} icon={<HugeiconsIcon icon={ShoppingBasket01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={w.n} sub={w.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setBaskets((b) => b + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Weave 1 {weaves[sel].n}</button>
        {baskets > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{baskets} {weaves[sel].n} woven - ₹{(baskets * weaves[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
