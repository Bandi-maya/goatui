"use client";

import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DropletIcon,
  FireIcon,
  FlameIcon,
  LayoutGridIcon,
  MirrorIcon,
  SnowflakeIcon,
  SodaCanIcon,
  Tap01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 84 - Navigation. Kowalski: ease-out, selection indicators,       */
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

/* 1. Soap unit: bar nav; bars cut from the slab. */
export function SoapUnitNav() {
  const bars = [
    { n: "Sandal bar", sub: "₹35, 100g", r: 35 },
    { n: "Neem bar", sub: "₹30, herbal", r: 30 },
    { n: "Multani bar", sub: "₹25, clay", r: 25 },
  ];
  const [sel, setSel] = useState(0);
  const [count, setCount] = useState(0);
  return (
    <Stage hint="Pick the bar and cut the slab.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Soap unit
        </p>
        <div className="space-y-1">
          {bars.map((b, i) => (
            <NavRow key={b.n} icon={<HugeiconsIcon icon={DropletIcon} size={12} className="shrink-0 text-muted-foreground" />} title={b.n} sub={b.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setCount((c) => c + 10)} className={`${smallBtn} mt-2 w-full justify-center`}>Cut 10 {bars[sel].n}</button>
        {count > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{count} {bars[sel].n} cut - ₹{(count * bars[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. Candle unit: kind nav; packs dip out. */
export function CandleUnitNav() {
  const kinds = [
    { n: "Plain candle", sub: "₹5 each, pack of 10", r: 50 },
    { n: "Scented candle", sub: "₹15 each, pack of 10", r: 150 },
    { n: "Decorative set", sub: "₹25 each, pack of 4", r: 100 },
  ];
  const [sel, setSel] = useState(0);
  const [packs, setPacks] = useState(0);
  return (
    <Stage hint="Pick the candle and dip the packs.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FlameIcon} size={13} className="text-muted-foreground" /> Candle unit
        </p>
        <div className="space-y-1">
          {kinds.map((k, i) => (
            <NavRow key={k.n} icon={<HugeiconsIcon icon={FlameIcon} size={12} className="shrink-0 text-muted-foreground" />} title={k.n} sub={k.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setPacks((p) => p + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Dip 1 pack of {kinds[sel].n}</button>
        {packs > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{packs} pack{packs === 1 ? "" : "s"} {kinds[sel].n} - ₹{(packs * kinds[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Ice factory: form nav; units slide out. */
export function IceFactoryNav() {
  const forms = [
    { n: "Ice block", sub: "₹40, 25 kg slab", r: 40 },
    { n: "Crushed bag", sub: "₹25, 5 kg bag", r: 25 },
    { n: "Cube bag", sub: "₹30, 5 kg bag", r: 30 },
  ];
  const [sel, setSel] = useState(0);
  const [units, setUnits] = useState(0);
  return (
    <Stage hint="Pick the form and load the units.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SnowflakeIcon} size={13} className="text-muted-foreground" /> Ice factory
        </p>
        <div className="space-y-1">
          {forms.map((f, i) => (
            <NavRow key={f.n} icon={<HugeiconsIcon icon={SnowflakeIcon} size={12} className="shrink-0 text-muted-foreground" />} title={f.n} sub={f.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setUnits((u) => u + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Load 1 {forms[sel].n}</button>
        {units > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{units} {forms[sel].n} loaded - ₹{(units * forms[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Soda works: flavour nav; crates bottle out. */
export function SodaWorksNav() {
  const flavours = [
    { n: "Plain soda", sub: "₹10/bottle, 24 per crate", r: 240 },
    { n: "Lemon soda", sub: "₹15/bottle, 24 per crate", r: 360 },
    { n: "Orange soda", sub: "₹15/bottle, 24 per crate", r: 360 },
  ];
  const [sel, setSel] = useState(0);
  const [crates, setCrates] = useState(0);
  return (
    <Stage hint="Pick the flavour and bottle the crates.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SodaCanIcon} size={13} className="text-muted-foreground" /> Soda works
        </p>
        <div className="space-y-1">
          {flavours.map((f, i) => (
            <NavRow key={f.n} icon={<HugeiconsIcon icon={SodaCanIcon} size={12} className="shrink-0 text-muted-foreground" />} title={f.n} sub={f.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setCrates((c) => c + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Bottle 1 crate of {flavours[sel].n}</button>
        {crates > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{crates} crate{crates === 1 ? "" : "s"} {flavours[sel].n} - ₹{(crates * flavours[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 5. Tiles yard: kind nav; hundreds stack up. */
export function TilesYardNav() {
  const kinds = [
    { n: "Mangalore tile", sub: "₹12/piece, clay", r: 1200 },
    { n: "Concrete tile", sub: "₹8/piece, pressed", r: 800 },
    { n: "Glazed tile", sub: "₹25/piece, shiny", r: 2500 },
  ];
  const [sel, setSel] = useState(0);
  const [hundreds, setHundreds] = useState(0);
  return (
    <Stage hint="Pick the tile and stack the hundreds.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={LayoutGridIcon} size={13} className="text-muted-foreground" /> Tiles yard
        </p>
        <div className="space-y-1">
          {kinds.map((k, i) => (
            <NavRow key={k.n} icon={<HugeiconsIcon icon={LayoutGridIcon} size={12} className="shrink-0 text-muted-foreground" />} title={k.n} sub={k.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setHundreds((h) => h + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Stack 100 {kinds[sel].n}</button>
        {hundreds > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{hundreds * 100} {kinds[sel].n} - ₹{(hundreds * kinds[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. Sanitary mart: fitting nav; items add to the order. */
export function SanitaryMartNav() {
  const items = [
    { n: "Bib tap", sub: "₹250, brass body", r: 250 },
    { n: "Kitchen sink", sub: "₹1,800, steel", r: 1800 },
    { n: "PVC pipe 10ft", sub: "₹180, 1 inch", r: 180 },
  ];
  const [sel, setSel] = useState(0);
  const [count, setCount] = useState(0);
  return (
    <Stage hint="Pick the fitting and add to the order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Tap01Icon} size={13} className="text-muted-foreground" /> Sanitary mart
        </p>
        <div className="space-y-1">
          {items.map((it, i) => (
            <NavRow key={it.n} icon={<HugeiconsIcon icon={Tap01Icon} size={12} className="shrink-0 text-muted-foreground" />} title={it.n} sub={it.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setCount((c) => c + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Add 1 {items[sel].n}</button>
        {count > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{count} {items[sel].n} ordered - ₹{(count * items[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Glass works: pane nav; square feet cut. */
export function GlassWorksNav() {
  const panes = [
    { n: "Window glass", sub: "₹60/sq ft, 4mm", r: 60 },
    { n: "Mirror", sub: "₹90/sq ft, bevelled", r: 90 },
    { n: "Toughened", sub: "₹140/sq ft, 8mm", r: 140 },
  ];
  const [sel, setSel] = useState(0);
  const [sqft, setSqft] = useState(0);
  return (
    <Stage hint="Pick the pane and cut the square feet.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MirrorIcon} size={13} className="text-muted-foreground" /> Glass works
        </p>
        <div className="space-y-1">
          {panes.map((p, i) => (
            <NavRow key={p.n} icon={<HugeiconsIcon icon={MirrorIcon} size={12} className="shrink-0 text-muted-foreground" />} title={p.n} sub={p.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setSqft((s) => s + 5)} className={`${smallBtn} mt-2 w-full justify-center`}>Cut 5 sq ft of {panes[sel].n}</button>
        {sqft > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{sqft} sq ft {panes[sel].n} - ₹{(sqft * panes[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 8. Match unit: box nav; bundles pack out. */
export function MatchUnitNav() {
  const boxes = [
    { n: "Wax matchbox", sub: "₹5, long sticks", r: 50 },
    { n: "Kitchen matchbox", sub: "₹3, daily use", r: 30 },
    { n: "Deluxe matchbox", sub: "₹8, extra long", r: 80 },
  ];
  const [sel, setSel] = useState(0);
  const [bundles, setBundles] = useState(0);
  return (
    <Stage hint="Pick the box and pack the bundles.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FireIcon} size={13} className="text-muted-foreground" /> Match unit
        </p>
        <div className="space-y-1">
          {boxes.map((b, i) => (
            <NavRow key={b.n} icon={<HugeiconsIcon icon={FireIcon} size={12} className="shrink-0 text-muted-foreground" />} title={b.n} sub={b.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setBundles((x) => x + 1)} className={`${smallBtn} mt-2 w-full justify-center`}>Pack 1 bundle (10) of {boxes[sel].n}</button>
        {bundles > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{bundles} bundle{bundles === 1 ? "" : "s"} {boxes[sel].n} - ₹{(bundles * boxes[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
