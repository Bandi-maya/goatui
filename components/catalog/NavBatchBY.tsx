"use client";

import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DrillIcon,
  GemIcon,
  GlassesIcon,
  MilkIcon,
  MusicNote01Icon,
  Plant01Icon,
  TentIcon,
  WheatIcon,
} from "@hugeicons/core-free-icons";

/* Batch 76 - Navigation. Kowalski: ease-out, selection indicators,       */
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

/* 1. Saraf jewellers: rate nav; grams booked at today's rate. */
export function SarafJewellersNav() {
  const items = [
    { n: "22K gold chain", sub: "₹7,150/gram, making extra", r: 7150 },
    { n: "24K gold coin", sub: "₹7,800/gram, 999 purity", r: 7800 },
    { n: "Silver anklet", sub: "₹95/gram, pair", r: 95 },
  ];
  const [sel, setSel] = useState(0);
  const [grams, setGrams] = useState(0);
  return (
    <Stage hint="Pick the item and book grams at today's rate.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GemIcon} size={13} className="text-muted-foreground" /> Saraf jewellers
        </p>
        <div className="space-y-1">
          {items.map((it, i) => (
            <NavRow key={it.n} icon={<HugeiconsIcon icon={GemIcon} size={12} className="shrink-0 text-muted-foreground" />} title={it.n} sub={it.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setGrams((g) => g + 5)} className={`${smallBtn} mt-2 w-full justify-center`}>Book 5 g of {items[sel].n}</button>
        {grams > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{grams} g {items[sel].n} - ₹{(grams * items[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. Fertilizer depot: grade nav; bags add to the lorry bill. */
export function FertilizerDepotNav() {
  const items = [
    { n: "Urea 45kg", sub: "₹266/bag, subsidised", r: 266 },
    { n: "DAP 50kg", sub: "₹1,350/bag, basal dose", r: 1350 },
    { n: "Potash 50kg", sub: "₹1,700/bag, flowering", r: 1700 },
  ];
  const [sel, setSel] = useState(1);
  const [bags, setBags] = useState(0);
  return (
    <Stage hint="Pick the grade and load the bags.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Plant01Icon} size={13} className="text-muted-foreground" /> Fertilizer depot
        </p>
        <div className="space-y-1">
          {items.map((it, i) => (
            <NavRow key={it.n} icon={<HugeiconsIcon icon={Plant01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={it.n} sub={it.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setBags((b) => b + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 1 bag of {items[sel].n}</button>
        {bags > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{bags} bag{bags === 1 ? "" : "s"} {items[sel].n} - ₹{(bags * items[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Tent house: rental nav; pieces add to the function booking. */
export function TentHouseNav() {
  const items = [
    { n: "Plastic chairs", sub: "₹8/chair/day", r: 8, unit: "chairs", step: 50 },
    { n: "Pandal 40x60", sub: "₹12,000/day with shamiyana", r: 12000, unit: "pandal", step: 1 },
    { n: "Lighting set", sub: "₹4,500/day, LED + genset", r: 4500, unit: "set", step: 1 },
  ];
  const [sel, setSel] = useState(0);
  const [qty, setQty] = useState(0);
  return (
    <Stage hint="Pick the rental and add it to the function.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TentIcon} size={13} className="text-muted-foreground" /> Tent house
        </p>
        <div className="space-y-1">
          {items.map((it, i) => (
            <NavRow key={it.n} icon={<HugeiconsIcon icon={TentIcon} size={12} className="shrink-0 text-muted-foreground" />} title={it.n} sub={it.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setQty((q) => q + items[sel].step)} className={`${smallBtn} mt-2 w-full justify-center`}>Add {items[sel].step} {items[sel].unit}</button>
        {qty > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{qty} {items[sel].unit} - ₹{(qty * items[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Music academy: class nav; enrolments count per class. */
export function MusicAcademyNav() {
  const classes = [
    { n: "Vocal", sub: "₹800/month, evening batch", f: 800 },
    { n: "Tabla", sub: "₹900/month, weekend batch", f: 900 },
    { n: "Veena", sub: "₹1,000/month, senior batch", f: 1000 },
  ];
  const [sel, setSel] = useState(0);
  const [enrolled, setEnrolled] = useState<number[]>([0, 0, 0]);
  const total = enrolled.reduce((s, c, i) => s + c * classes[i].f, 0);
  const count = enrolled.reduce((s, c) => s + c, 0);
  return (
    <Stage hint="Pick the class and enrol the students.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MusicNote01Icon} size={13} className="text-muted-foreground" /> Music academy
        </p>
        <div className="space-y-1">
          {classes.map((c, i) => (
            <NavRow key={c.n} icon={<HugeiconsIcon icon={MusicNote01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={c.n} sub={c.sub} active={sel === i} onClick={() => setSel(i)} badge={enrolled[i] ? `${enrolled[i]}` : undefined} />
          ))}
        </div>
        <button onClick={() => setEnrolled((e) => e.map((v, i) => (i === sel ? v + 1 : v)))} className={`${smallBtn} mt-2 w-full justify-center`}>Enrol 1 student in {classes[sel].n}</button>
        {count > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{count} student{count === 1 ? "" : "s"} - ₹{total.toLocaleString("en-IN")}/month</p>}
      </div>
    </Stage>
  );
}

/* 5. Borewell service: rig nav; feet drilled total the bill. */
export function BorewellServiceNav() {
  const jobs = [
    { n: '6.5" casing', sub: "₹90/foot, hard rock", r: 90 },
    { n: '4.5" casing', sub: "₹70/foot, soft soil", r: 70 },
    { n: "Rebore", sub: "₹50/foot, old well", r: 50 },
  ];
  const [sel, setSel] = useState(0);
  const [feet, setFeet] = useState(0);
  return (
    <Stage hint="Pick the drilling job and run the rig.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DrillIcon} size={13} className="text-muted-foreground" /> Borewell service
        </p>
        <div className="space-y-1">
          {jobs.map((j, i) => (
            <NavRow key={j.n} icon={<HugeiconsIcon icon={DrillIcon} size={12} className="shrink-0 text-muted-foreground" />} title={j.n} sub={j.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setFeet((f) => f + 50)} className={`${smallBtn} mt-2 w-full justify-center`}>Drill 50 feet of {jobs[sel].n}</button>
        {feet > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{feet} ft {jobs[sel].n} - ₹{(feet * jobs[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. Milk collection: route nav; litres poured total the payout. */
export function MilkCollectionNav() {
  const kinds = [
    { n: "Cow milk", sub: "₹32/litre, morning route", r: 32 },
    { n: "Buffalo milk", sub: "₹44/litre, high fat", r: 44 },
    { n: "Curd", sub: "₹60/litre, set in cans", r: 60 },
  ];
  const [sel, setSel] = useState(0);
  const [litres, setLitres] = useState(0);
  return (
    <Stage hint="Pick the can and pour the litres.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MilkIcon} size={13} className="text-muted-foreground" /> Milk collection
        </p>
        <div className="space-y-1">
          {kinds.map((k, i) => (
            <NavRow key={k.n} icon={<HugeiconsIcon icon={MilkIcon} size={12} className="shrink-0 text-muted-foreground" />} title={k.n} sub={k.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setLitres((l) => l + 10)} className={`${smallBtn} mt-2 w-full justify-center`}>Pour 10 litres of {kinds[sel].n}</button>
        {litres > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{litres} L {kinds[sel].n} - ₹{(litres * kinds[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Ration shop: quota nav; items toggle as collected. */
export function RationShopNav() {
  const quota = [
    { n: "Rice 5 kg", sub: "free under PDS" },
    { n: "Wheat 3 kg", sub: "₹2/kg, fair price" },
    { n: "Sugar 1 kg", sub: "₹13/kg, per card" },
  ];
  const [got, setGot] = useState<boolean[]>([false, false, false]);
  const done = got.filter(Boolean).length;
  return (
    <Stage hint="Tick off what this ration card collected.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={WheatIcon} size={13} className="text-muted-foreground" /> Ration shop
        </p>
        <div className="space-y-1">
          {quota.map((q, i) => (
            <button key={q.n} onClick={() => setGot((g) => g.map((v, j) => (j === i ? !v : v)))} className={`${navRow} relative ${got[i] ? "border-primary bg-primary/5" : "border-border"}`}>
              {got[i] && <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
              <HugeiconsIcon icon={WheatIcon} size={12} className="shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className={`block truncate ${got[i] ? "line-through text-muted-foreground" : "text-foreground"}`}>{q.n}</span>
                <span className="block truncate text-[9px] text-muted-foreground">{q.sub}</span>
              </span>
              <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground">{got[i] ? "done" : "due"}</span>
            </button>
          ))}
        </div>
        <p className="pt-2 text-center text-[10px] font-bold text-primary">{done} of {quota.length} items collected{done === quota.length ? " - card closed" : ""}</p>
      </div>
    </Stage>
  );
}

/* 8. Optical store: counter nav; pieces add to the tray. */
export function OpticalStoreNav() {
  const items = [
    { n: "Frames", sub: "₹800, acetate", r: 800 },
    { n: "Lens pair", sub: "₹1,200, blue-cut", r: 1200 },
    { n: "Sunglasses", sub: "₹1,500, polarised", r: 1500 },
  ];
  const [sel, setSel] = useState(0);
  const [pieces, setPieces] = useState(0);
  return (
    <Stage hint="Pick the piece and add it to the tray.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GlassesIcon} size={13} className="text-muted-foreground" /> Optical store
        </p>
        <div className="space-y-1">
          {items.map((it, i) => (
            <NavRow key={it.n} icon={<HugeiconsIcon icon={GlassesIcon} size={12} className="shrink-0 text-muted-foreground" />} title={it.n} sub={it.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setPieces((p) => p + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Add {items[sel].n} to tray</button>
        {pieces > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{pieces} {items[sel].n} in tray - ₹{(pieces * items[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
