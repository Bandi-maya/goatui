"use client";

import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  File01Icon,
  FlameIcon,
  GemIcon,
  MountainIcon,
  Plant01Icon,
  SnowflakeIcon,
  TentIcon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 72 - Navigation. Kowalski: ease-out, selection indicators,       */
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

/* 1. Gravel yard: size nav; tractor loads total the bill. */
export function GravelYardNav() {
  const sizes = [
    { n: "20mm jelly", sub: "₹2,800/tractor load, concrete", r: 2800 },
    { n: "40mm jelly", sub: "₹2,400/load, foundation", r: 2400 },
    { n: "Stone dust", sub: "₹1,900/load, flooring", r: 1900 },
  ];
  const [sel, setSel] = useState(0);
  const [loads, setLoads] = useState(0);
  return (
    <Stage hint="Pick the jelly size and book the loads.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MountainIcon} size={13} className="text-muted-foreground" /> Gravel yard
        </p>
        <div className="space-y-1">
          {sizes.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={MountainIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setLoads((l) => l + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Book 1 load of {sizes[sel].n}</button>
        {loads > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{loads} load{loads === 1 ? "" : "s"} {sizes[sel].n} - ₹{(loads * sizes[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. Generator rent: kVA nav; hours total the rent. */
export function GeneratorRentNav() {
  const gens = [
    { n: "5 kVA", sub: "₹300/hr, house function", r: 300 },
    { n: "15 kVA", sub: "₹700/hr, small hall", r: 700 },
    { n: "45 kVA", sub: "₹1,800/hr, marriage hall", r: 1800 },
  ];
  const [sel, setSel] = useState(1);
  const [hrs, setHrs] = useState(0);
  return (
    <Stage hint="Pick the generator and run the hours.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> Generator rent
        </p>
        <div className="space-y-1">
          {gens.map((g, i) => (
            <NavRow key={g.n} icon={<HugeiconsIcon icon={ZapIcon} size={12} className="shrink-0 text-muted-foreground" />} title={g.n} sub={g.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setHrs((h) => h + 2)} className={`${smallBtn} mt-2 w-full justify-center`}>Rent {gens[sel].n} for 2 hrs</button>
        {hrs > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{hrs} hrs {gens[sel].n} - ₹{(hrs * gens[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Cold storage: chamber nav; crates go in per chamber. */
export function ColdStorageNav() {
  const chambers = [
    { n: "Chamber A", sub: "potato, 2 deg C" },
    { n: "Chamber B", sub: "onion, dry and airy" },
    { n: "Chamber C", sub: "lemon, 8 deg C" },
  ];
  const [sel, setSel] = useState(0);
  const [crates, setCrates] = useState<number[]>([0, 0, 0]);
  return (
    <Stage hint="Store the harvest crates by chamber.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SnowflakeIcon} size={13} className="text-muted-foreground" /> Cold storage
        </p>
        <div className="space-y-1">
          {chambers.map((c, i) => (
            <NavRow key={c.n} icon={<HugeiconsIcon icon={SnowflakeIcon} size={12} className="shrink-0 text-muted-foreground" />} title={c.n} sub={c.sub} active={sel === i} onClick={() => setSel(i)} badge={crates[i] ? `${crates[i]} crates` : undefined} />
          ))}
        </div>
        <button onClick={() => setCrates((c) => c.map((v, i) => (i === sel ? v + 5 : v)))} className={`${smallBtn} mt-2 w-full justify-center`}>Store 5 crates in {chambers[sel].n}</button>
        {crates[sel] > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{chambers[sel].n}: {crates[sel]} crates stored</p>}
      </div>
    </Stage>
  );
}

/* 4. Bamboo yard: pole nav; lengths total the estimate. */
export function BambooYardNav() {
  const poles = [
    { n: "10 ft pole", sub: "₹60 each, fencing", r: 60 },
    { n: "20 ft pole", sub: "₹140 each, pandal", r: 140 },
    { n: "Split bamboo", sub: "₹35 each, weaving", r: 35 },
  ];
  const [sel, setSel] = useState(0);
  const [qty, setQty] = useState(0);
  return (
    <Stage hint="Pick the pole and count the bundle.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Plant01Icon} size={13} className="text-muted-foreground" /> Bamboo yard
        </p>
        <div className="space-y-1">
          {poles.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={Plant01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={p.n} sub={p.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setQty((q) => q + 5)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 5 {poles[sel].n.toLowerCase()}s</button>
        {qty > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{qty} {poles[sel].n.toLowerCase()}s - ₹{(qty * poles[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 5. Firewood depot: wood nav; loads price the winter stock. */
export function FirewoodDepotNav() {
  const woods = [
    { n: "Tamarind", sub: "₹3,200/load, burns slow", r: 3200 },
    { n: "Eucalyptus", sub: "₹2,400/load, quick fire", r: 2400 },
    { n: "Coconut husk", sub: "₹1,800/load, for stoves", r: 1800 },
  ];
  const [sel, setSel] = useState(0);
  const [loads, setLoads] = useState(0);
  return (
    <Stage hint="Pick the wood and stack the loads.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FlameIcon} size={13} className="text-muted-foreground" /> Firewood depot
        </p>
        <div className="space-y-1">
          {woods.map((w, i) => (
            <NavRow key={w.n} icon={<HugeiconsIcon icon={FlameIcon} size={12} className="shrink-0 text-muted-foreground" />} title={w.n} sub={w.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setLoads((l) => l + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Stack 1 load of {woods[sel].n.toLowerCase()}</button>
        {loads > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{loads} load{loads === 1 ? "" : "s"} {woods[sel].n.toLowerCase()} - ₹{(loads * woods[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. Paper mart: grade nav; reams add to the order. */
export function PaperMartNav() {
  const grades = [
    { n: "A4 70gsm", sub: "₹240/ream, office", r: 240 },
    { n: "A4 80gsm", sub: "₹280/ream, printing", r: 280 },
    { n: "Art paper", sub: "₹520/ream, covers", r: 520 },
  ];
  const [sel, setSel] = useState(0);
  const [reams, setReams] = useState(0);
  return (
    <Stage hint="Pick the paper and order the reams.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={File01Icon} size={13} className="text-muted-foreground" /> Paper mart
        </p>
        <div className="space-y-1">
          {grades.map((g, i) => (
            <NavRow key={g.n} icon={<HugeiconsIcon icon={File01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={g.n} sub={g.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setReams((r) => r + 2)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 2 reams of {grades[sel].n}</button>
        {reams > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{reams} reams {grades[sel].n} - ₹{(reams * grades[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Tarpaulin shop: size nav; sheets price the cover. */
export function TarpaulinNav() {
  const sheets = [
    { n: "12x9 ft", sub: "₹350, blue 120gsm", r: 350 },
    { n: "18x12 ft", sub: "₹650, truck cover", r: 650 },
    { n: "24x18 ft", sub: "₹1,100, pandal top", r: 1100 },
  ];
  const [sel, setSel] = useState(1);
  const [qty, setQty] = useState(0);
  return (
    <Stage hint="Pick the sheet size for the monsoon.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TentIcon} size={13} className="text-muted-foreground" /> Tarpaulin shop
        </p>
        <div className="space-y-1">
          {sheets.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={TentIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setQty((q) => q + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 1 sheet of {sheets[sel].n}</button>
        {qty > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{qty} sheet{qty === 1 ? "" : "s"} {sheets[sel].n} - ₹{(qty * sheets[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 8. Marble shop: stone nav; slabs price the flooring. */
export function MarbleGraniteNav() {
  const stones = [
    { n: "Kota stone", sub: "₹45/sq ft, cool floors", r: 45 },
    { n: "Granite", sub: "₹120/sq ft, kitchen top", r: 120 },
    { n: "Italian marble", sub: "₹350/sq ft, hall", r: 350 },
  ];
  const [sel, setSel] = useState(2);
  const [sqft, setSqft] = useState(0);
  return (
    <Stage hint="Pick the stone and measure the floor.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GemIcon} size={13} className="text-muted-foreground" /> Marble and granite
        </p>
        <div className="space-y-1">
          {stones.map((s, i) => (
            <NavRow key={s.n} icon={<HugeiconsIcon icon={GemIcon} size={12} className="shrink-0 text-muted-foreground" />} title={s.n} sub={s.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setSqft((f) => f + 50)} className={`${smallBtn} mt-2 w-full justify-center`}>Measure 50 sq ft {stones[sel].n.toLowerCase()}</button>
        {sqft > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{sqft} sq ft {stones[sel].n.toLowerCase()} - ₹{(sqft * stones[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
