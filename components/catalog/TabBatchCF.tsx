"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CricketBatIcon,
  GuitarIcon,
  HangerIcon,
  Plant02Icon,
  ToyTrainIcon,
  UmbrellaIcon,
  UtensilsIcon,
  WheatIcon,
} from "@hugeicons/core-free-icons";

/* Batch 83 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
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

/* 1. Readymade: wear tabs; pieces add to the parcel. */
export function ReadymadeTabs() {
  const wear: Record<string, [string, number][]> = {
    Shirts: [["Cotton shirt", 450], ["Checked shirt", 550]],
    Pants: [["Formal pant", 700], ["Jeans", 900], ["Track pant", 350]],
    Kurtas: [["Cotton kurta", 500], ["Silk kurta", 1200]],
  };
  const [cur, setCur] = useState("Shirts");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick the wear and parcel it up.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={HangerIcon} size={13} className="text-muted-foreground" /> Readymade
        </p>
        <TabBar id="ready" tabs={Object.keys(wear)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={wear[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} piece${n === 1 ? "" : "s"} in parcel - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Toy shop: kind tabs; toys add to the bag. */
export function ToyShopTabs() {
  const toys: Record<string, [string, number][]> = {
    Trains: [["Wind-up train", 150], ["Track set", 400]],
    Blocks: [["Blocks 50 pc", 250], ["Blocks 100 pc", 450]],
    Games: [["Ludo board", 120], ["Carrom board", 800], ["Chess set", 300]],
  };
  const [cur, setCur] = useState("Trains");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Fill the birthday bag from the shelves.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ToyTrainIcon} size={13} className="text-muted-foreground" /> Toy shop
        </p>
        <TabBar id="toy" tabs={Object.keys(toys)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={toys[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} toy${n === 1 ? "" : "s"} in bag - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Steel utensils: shelf tabs; pieces add to the crate. */
export function SteelUtensilTabs() {
  const shelves: Record<string, [string, number][]> = {
    Plates: [["Dinner plate", 90], ["Partition plate", 120]],
    Pots: [["Handi 2L", 350], ["Patila 5L", 550]],
    Tiffins: [["2-tier tiffin", 220], ["4-tier tiffin", 380]],
  };
  const [cur, setCur] = useState("Plates");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Stack the crate for the new kitchen.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UtensilsIcon} size={13} className="text-muted-foreground" /> Steel utensils
        </p>
        <TabBar id="steel" tabs={Object.keys(shelves)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={shelves[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} piece${n === 1 ? "" : "s"} in crate - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Plant nursery: kind tabs; saplings add to the bag. */
export function PlantNurseryTabs() {
  const plants: Record<string, [string, number][]> = {
    Fruit: [["Mango graft", 80], ["Guava sapling", 60]],
    Flower: [["Rose plant", 50], ["Jasmine plant", 40], ["Marigold tray", 30]],
    Shade: [["Neem sapling", 45], ["Rain tree", 70]],
  };
  const [cur, setCur] = useState("Fruit");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Bag the saplings for the backyard.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Plant02Icon} size={13} className="text-muted-foreground" /> Plant nursery
        </p>
        <TabBar id="nursery" tabs={Object.keys(plants)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={plants[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} sapling${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Umbrella: size tabs; pieces add to the order. */
export function UmbrellaTabs() {
  const sizes: Record<string, [string, number][]> = {
    Folding: [["2-fold black", 250], ["3-fold colour", 300]],
    Gents: [["Gents big", 350], ["Rain coat set", 600]],
    Kids: [["Kids cartoon", 200], ["School colour", 220]],
  };
  const [cur, setCur] = useState("Folding");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Stock up before the monsoon.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UmbrellaIcon} size={13} className="text-muted-foreground" /> Umbrella shop
        </p>
        <TabBar id="umbrella" tabs={Object.keys(sizes)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={sizes[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Sports goods: game tabs; gear adds to the kit. */
export function SportsGoodsTabs() {
  const games: Record<string, [string, number][]> = {
    Cricket: [["Tennis bat", 350], ["Season ball", 120]],
    Badminton: [["Racket pair", 500], ["Shuttle box", 250]],
    Volleyball: [["Volleyball", 400], ["Net", 700]],
  };
  const [cur, setCur] = useState("Cricket");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Kit the team for the tournament.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CricketBatIcon} size={13} className="text-muted-foreground" /> Sports goods
        </p>
        <TabBar id="sports" tabs={Object.keys(games)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={games[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} in kit - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Music instruments: kind tabs; pieces add to the order. */
export function MusicInstrumentTabs() {
  const kinds: Record<string, [string, number][]> = {
    Strings: [["Guitar", 3500], ["Veena string set", 250]],
    Percussion: [["Tabla pair", 4500], ["Dollu", 1800]],
    Wind: [["Flute bamboo", 300], ["Harmonica", 450]],
  };
  const [cur, setCur] = useState("Strings");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick the instruments for the troupe.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GuitarIcon} size={13} className="text-muted-foreground" /> Music instruments
        </p>
        <TabBar id="music" tabs={Object.keys(kinds)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={kinds[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} piece${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Millet shop: grain tabs; kilos add to the sack. */
export function MilletShopTabs() {
  const grains: Record<string, [string, number][]> = {
    Ragi: [["Ragi kg", 45], ["Ragi flour kg", 60]],
    Jowar: [["Jowar kg", 50], ["Jowar flour kg", 65]],
    Foxtail: [["Foxtail kg", 90], ["Little millet kg", 85]],
  };
  const [cur, setCur] = useState("Ragi");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Fill the sack with siridhanya.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={WheatIcon} size={13} className="text-muted-foreground" /> Millet shop
        </p>
        <TabBar id="millet" tabs={Object.keys(grains)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={grains[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} kg in sack - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
