"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BedIcon,
  BeltIcon,
  BucketIcon,
  HangerIcon,
  Lamp01Icon,
  NewspaperIcon,
  PackageIcon,
  PaletteIcon,
} from "@hugeicons/core-free-icons";

/* Batch 75 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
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

/* 1. Wool shop: wear tabs; balls and pieces total up. */
export function WoolShopTabs() {
  const goods: Record<string, [string, number][]> = {
    Wool: [["Local ball 100g", 60], ["Soft ball 100g", 110]],
    Sweaters: [["Kids sweater", 350], ["Gents sweater", 650], ["Ladies cardigan", 700]],
    Extras: [["Muffler", 150], ["Woollen cap", 90], ["Socks pair", 60]],
  };
  const [cur, setCur] = useState("Wool");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Stock up before the cold sets in.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={HangerIcon} size={13} className="text-muted-foreground" /> Wool shop
        </p>
        <TabBar id="wool" tabs={Object.keys(goods)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={goods[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Leather goods: kind tabs; items add to the bill. */
export function LeatherGoodsTabs() {
  const goods: Record<string, [string, number][]> = {
    Belts: [["Formal belt", 250], ["Casual belt", 180]],
    Wallets: [["Bi-fold", 400], ["Long wallet", 550], ["Card holder", 250]],
    Bags: [["Office bag", 1200], ["Laptop bag", 1500]],
  };
  const [cur, setCur] = useState("Belts");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick leather goods for the gift.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BeltIcon} size={13} className="text-muted-foreground" /> Leather house
        </p>
        <TabBar id="leather" tabs={Object.keys(goods)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={goods[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} billed - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Handicrafts: material tabs; pieces add to the parcel. */
export function HandicraftTabs() {
  const crafts: Record<string, [string, number][]> = {
    Wood: [["Rosewood elephant", 850], ["Sandal box", 1200]],
    Cloth: [["Kasuti runner", 600], ["Lambani pouch", 350]],
    Metal: [["Bidri vase", 1500], ["Brass lamp", 900]],
  };
  const [cur, setCur] = useState("Wood");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Fill a parcel at the crafts emporium.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PaletteIcon} size={13} className="text-muted-foreground" /> Crafts emporium
        </p>
        <TabBar id="craft" tabs={Object.keys(crafts)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={crafts[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} piece${n === 1 ? "" : "s"} in parcel - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Brass items: use tabs; pieces total the polish bill. */
export function BrassItemsTabs() {
  const items: Record<string, [string, number][]> = {
    Lamps: [["Kamakshi lamp", 750], ["Standing lamp", 1400]],
    Puja: [["Puja thali", 500], ["Panchapatra set", 350], ["Bell", 280]],
    Vessels: [["Water pot", 1100], ["Para measure", 900]],
  };
  const [cur, setCur] = useState("Lamps");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick brass for the puja room.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Lamp01Icon} size={13} className="text-muted-foreground" /> Brass bazaar
        </p>
        <TabBar id="brass" tabs={Object.keys(items)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={items[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} piece${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Plastic ware: room tabs; items add to the basket. */
export function PlasticWareTabs() {
  const goods: Record<string, [string, number][]> = {
    Kitchen: [["Water jug", 120], ["Lunch box", 180], ["Masala box", 150]],
    Bathroom: [["Bucket 20L", 220], ["Mug", 45], ["Soap case", 35]],
    Home: [["Stool", 250], ["Dustbin", 180], ["Clips pack", 40]],
  };
  const [cur, setCur] = useState("Kitchen");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Fill the basket room by room.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BucketIcon} size={13} className="text-muted-foreground" /> Plastic bazaar
        </p>
        <TabBar id="plastic" tabs={Object.keys(goods)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={goods[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} item${n === 1 ? "" : "s"} - ₹${t}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Blanket shop: weight tabs; pieces total up. */
export function BlanketShopTabs() {
  const goods: Record<string, [string, number][]> = {
    Blankets: [["Single blanket", 400], ["Double blanket", 650], ["Mink blanket", 1100]],
    Quilts: [["Cotton quilt", 800], ["Razai", 950]],
    Rugs: [["Floor rug", 300], ["Door mat", 90]],
  };
  const [cur, setCur] = useState("Blankets");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Pick bedding for the winter.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BedIcon} size={13} className="text-muted-foreground" /> Blanket shop
        </p>
        <TabBar id="blanket" tabs={Object.keys(goods)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={goods[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} piece${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Newspaper stand: language tabs; subscribing marks the paper. */
export function NewspaperTabs() {
  const papers: Record<string, [string, number][]> = {
    Kannada: [["Prajavani", 6], ["Vijaya Karnataka", 6], ["Udayavani", 5]],
    English: [["The Hindu", 12], ["Deccan Herald", 8], ["Times of India", 7]],
    Evening: [["Sanjevani", 4], ["Kannada Prabha", 5]],
  };
  const [cur, setCur] = useState("Kannada");
  const [subs, setSubs] = useState<string[]>([]);
  const monthly = subs.reduce((s, p) => s + (Object.values(papers).flat().find(([n]) => n === p)?.[1] || 0) * 30, 0);
  return (
    <Stage hint="Subscribe the daily papers for home.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={NewspaperIcon} size={13} className="text-muted-foreground" /> Paper stand
        </p>
        <TabBar id="paper" tabs={Object.keys(papers)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {papers[cur].map(([n, p]) => (
                <div key={n} className={row}>
                  <span className="text-foreground">{n} ₹{p}/day</span>
                  <button onClick={() => setSubs((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]))} className={`${smallBtn} ${subs.includes(n) ? "border-primary text-primary" : ""}`}>{subs.includes(n) ? "Subscribed" : "Subscribe"}</button>
                </div>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{subs.length} paper{subs.length === 1 ? "" : "s"} - about ₹{monthly.toLocaleString("en-IN")}/mo</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Animal feed: animal tabs; bags total the month. */
export function AnimalFeedTabs() {
  const feeds: Record<string, [string, number][]> = {
    Cow: [["Cotton seed cake", 1350], ["Bypass fat 10kg", 900], ["Mineral mix", 250]],
    Poultry: [["Layer mash 50kg", 1450], ["Broiler starter", 1550]],
    Goat: [["Goat pellet 25kg", 800], ["Jowar straw load", 1200]],
  };
  const [cur, setCur] = useState("Cow");
  const [cart, setCart] = useState<Record<string, number>>({});
  return (
    <Stage hint="Stock the shed's feed for the month.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Feed store
        </p>
        <TabBar id="feed" tabs={Object.keys(feeds)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}><CountList items={feeds[cur]} cart={cart} setCart={setCart} footer={(n, t) => `${n} bag${n === 1 ? "" : "s"} - ₹${t.toLocaleString("en-IN")}`} /></Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
