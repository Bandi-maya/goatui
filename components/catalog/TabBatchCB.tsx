"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book03Icon,
  EggIcon,
  FishIcon,
  Medicine01Icon,
  PaintBucketIcon,
  PopcornIcon,
  TireIcon,
  ToolsIcon,
} from "@hugeicons/core-free-icons";

/* Batch 79 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
/* transform-only. Every tab panel's controls really work.                */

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

/* Shared counter-list body: rows add, footer totals. */
function CountList({ items, cart, setCart, footer }: { items: [string, number][]; cart: Record<string, number>; setCart: (f: (c: Record<string, number>) => Record<string, number>) => void; footer: (n: number, t: number) => string }) {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((s, [k, v]) => s + (items.find(([n]) => n === k)?.[1] || 0) * v, 0);
  return (
    <>
      <div className="space-y-1">
        {items.map(([n, p]) => (
          <button key={n} onClick={() => setCart((c) => ({ ...c, [n]: (c[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
            <span className="text-foreground">{n}</span>
            <span className="text-muted-foreground">₹{p.toLocaleString("en-IN")}{cart[n] ? ` x${cart[n]}` : ""}</span>
          </button>
        ))}
      </div>
      <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{footer(count, total)}</p>
    </>
  );
}

/* 1. Fish market: catch tabs; kilos add to the basket. */
export function FishMarketTabs() {
  const catch_: Record<string, [string, number][]> = {
    Seafish: [["Seer fish kg", 450], ["Pomfret kg", 500]],
    River: [["Rohu kg", 220], ["Catla kg", 240], ["Tilapia kg", 160]],
    Shell: [["Prawns kg", 400], ["Crab kg", 350]],
  };
  const [cur, setCur] = useState("Seafish");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick the day's catch by the kilo.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FishIcon} size={13} className="text-muted-foreground" /> Fish market
        </p>
        <TabBar id="fish" tabs={Object.keys(catch_)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={catch_[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} kg in basket - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Egg shop: kind tabs; eggs add to the tray. */
export function EggShopTabs() {
  const kinds: Record<string, [string, number][]> = {
    White: [["Single egg", 6], ["Tray of 30", 170]],
    Brown: [["Single egg", 8], ["Tray of 30", 230]],
    Country: [["Single egg", 12], ["Dozen", 140]],
  };
  const [cur, setCur] = useState("White");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Stock the egg tray for the week.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={EggIcon} size={13} className="text-muted-foreground" /> Egg shop
        </p>
        <TabBar id="egg" tabs={Object.keys(kinds)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={kinds[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} in tray - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Cinema hall: language tabs; tickets add up. */
export function CinemaHallTabs() {
  const shows: Record<string, [string, number][]> = {
    Kannada: [["Morning show", 120], ["Evening show", 150]],
    Hindi: [["Matinee", 160], ["First class", 200]],
    Telugu: [["Balcony", 180], ["Second show", 140]],
  };
  const [cur, setCur] = useState("Kannada");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick the show and book the tickets.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PopcornIcon} size={13} className="text-muted-foreground" /> Cinema hall
        </p>
        <TabBar id="cinema" tabs={Object.keys(shows)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={shows[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} ticket${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Book depot: shelf tabs; books add to the bundle. */
export function BookDepotTabs() {
  const shelves: Record<string, [string, number][]> = {
    Textbooks: [["SSLC set", 450], ["PUC physics", 320]],
    Guides: [["Kannada guide", 150], ["Maths guide", 180], ["English guide", 150]],
    Novels: [["Kuvempu novel", 180], ["Tejaswi novel", 160]],
  };
  const [cur, setCur] = useState("Textbooks");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Fill the school bundle from the shelves.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Book03Icon} size={13} className="text-muted-foreground" /> Book depot
        </p>
        <TabBar id="book" tabs={Object.keys(shelves)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={shelves[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} book${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Medical store: form tabs; items add to the bill. */
export function MedicalStoreTabs() {
  const forms: Record<string, [string, number][]> = {
    Tablets: [["Paracetamol strip", 25], ["Cetirizine strip", 30]],
    Syrups: [["Cough syrup", 85], ["Vitamin syrup", 120]],
    Tonics: [["Iron tonic", 140], ["Multivitamin", 160]],
  };
  const [cur, setCur] = useState("Tablets");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Fill the prescription at the counter.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Medicine01Icon} size={13} className="text-muted-foreground" /> Medical store
        </p>
        <TabBar id="med" tabs={Object.keys(forms)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={forms[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} billed - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Hardware store: aisle tabs; items add to the gunny bag. */
export function HardwareStoreTabs() {
  const aisles: Record<string, [string, number][]> = {
    Nails: [["Nails 1 kg", 80], ["Screws 100 pc", 60]],
    Hinges: [["Door hinge pair", 40], ["Cabinet hinge", 25], ["Bolt latch", 35]],
    Tools: [["Spanner set", 250], ["Hammer", 180]],
  };
  const [cur, setCur] = useState("Nails");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Bag the fittings for the repair work.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ToolsIcon} size={13} className="text-muted-foreground" /> Hardware store
        </p>
        <TabBar id="hardware" tabs={Object.keys(aisles)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={aisles[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Paint shop: finish tabs; litres add to the job. */
export function PaintShopTabs() {
  const finishes: Record<string, [string, number][]> = {
    Enamel: [["Gloss litre", 320], ["Satin litre", 300]],
    Emulsion: [["Interior litre", 380], ["Exterior litre", 420]],
    Primer: [["Wall primer litre", 260], ["Metal primer litre", 240]],
  };
  const [cur, setCur] = useState("Enamel");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Mix the litres for the house job.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PaintBucketIcon} size={13} className="text-muted-foreground" /> Paint shop
        </p>
        <TabBar id="paint" tabs={Object.keys(finishes)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={finishes[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} litre${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Tyre shop: vehicle tabs; tyres add to the fitting list. */
export function TyreShopTabs() {
  const vehicles: Record<string, [string, number][]> = {
    Cycle: [["Cycle tyre", 250], ["Cycle tube", 90]],
    Bike: [["Bike front tyre", 1200], ["Bike rear tyre", 1500]],
    Scooter: [["Scooter tyre", 900], ["Scooter tube", 250]],
  };
  const [cur, setCur] = useState("Cycle");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick the tyre and fit it today.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TireIcon} size={13} className="text-muted-foreground" /> Tyre shop
        </p>
        <TabBar id="tyre" tabs={Object.keys(vehicles)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={vehicles[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} to fit - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
