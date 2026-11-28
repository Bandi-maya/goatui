"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BulbIcon,
  GlassesIcon,
  HangerIcon,
  JarIcon,
  MortarIcon,
  PackageIcon,
  PerfumeIcon,
  ShoesIcon,
} from "@hugeicons/core-free-icons";

/* Batch 71 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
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

/* 1. Cement shop: material tabs; bags total at each rate. */
export function CementShopTabs() {
  const mats: Record<string, [string, number][]> = {
    Cement: [["ACC 50kg", 385], ["UltraTech 50kg", 395]],
    Steel: [["8mm rod kg", 62], ["10mm rod kg", 60], ["12mm rod kg", 58]],
    Sand: [["River sand load", 9500], ["M-sand load", 6200]],
  };
  const [cur, setCur] = useState("Cement");
  const [cart, setCart] = useState<Record<string, number>>({});
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((s, [k, v]) => {
    const price = Object.values(mats).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Add materials to the site order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Building materials
        </p>
        <TabBar id="cement" tabs={Object.keys(mats)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {mats[cur].map(([n, p]) => (
                <button key={n} onClick={() => setCart((c) => ({ ...c, [n]: (c[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p.toLocaleString("en-IN")}{cart[n] ? ` x${cart[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} item{count === 1 ? "" : "s"} - ₹{total.toLocaleString("en-IN")}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Electrical shop: fitting tabs; adding items bills them. */
export function ElectricalShopTabs() {
  const goods: Record<string, [string, number][]> = {
    Lights: [["LED bulb 9W", 90], ["Tube light", 220], ["Panel light", 450]],
    Switches: [["6A switch", 35], ["16A switch", 65], ["Fan regulator", 180]],
    Wires: [["1 sqmm 90m", 950], ["1.5 sqmm 90m", 1400]],
  };
  const [cur, setCur] = useState("Lights");
  const [bill, setBill] = useState<Record<string, number>>({});
  const count = Object.values(bill).reduce((a, b) => a + b, 0);
  const total = Object.entries(bill).reduce((s, [k, v]) => {
    const price = Object.values(goods).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Build the electrician's bill by fitting.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BulbIcon} size={13} className="text-muted-foreground" /> Electrical shop
        </p>
        <TabBar id="electrical" tabs={Object.keys(goods)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {goods[cur].map(([n, p]) => (
                <button key={n} onClick={() => setBill((b) => ({ ...b, [n]: (b[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p.toLocaleString("en-IN")}{bill[n] ? ` x${bill[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} item{count === 1 ? "" : "s"} billed - ₹{total.toLocaleString("en-IN")}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. School uniform: piece tabs; sizes add to the stitch list. */
export function SchoolUniformTabs() {
  const pieces: Record<string, [string, number][]> = {
    Shirt: [["Size 24", 240], ["Size 28", 260], ["Size 32", 280]],
    Shorts: [["Size 24", 200], ["Size 28", 220]],
    Pinafore: [["Size 24", 300], ["Size 28", 320]],
  };
  const [cur, setCur] = useState("Shirt");
  const [stitch, setStitch] = useState<string[]>([]);
  return (
    <Stage hint="Pick sizes to stitch for the new term.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={HangerIcon} size={13} className="text-muted-foreground" /> Uniform tailor
        </p>
        <TabBar id="uniform" tabs={Object.keys(pieces)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {pieces[cur].map(([n, p]) => {
                const key = `${cur} ${n}`;
                return (
                  <div key={key} className={row}>
                    <span className="text-foreground">{n} ₹{p}</span>
                    <button onClick={() => setStitch((s) => (s.includes(key) ? s.filter((x) => x !== key) : [...s, key]))} className={`${smallBtn} ${stitch.includes(key) ? "border-primary text-primary" : ""}`}>{stitch.includes(key) ? "Listed" : "Stitch"}</button>
                  </div>
                );
              })}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{stitch.length} piece{stitch.length === 1 ? "" : "s"} on stitch list</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Opticals: type tabs; trying marks the frame. */
export function OpticalsTabs() {
  const types: Record<string, [string, number][]> = {
    Frames: [["Round acetate", 1200], ["Rectangle metal", 1500], ["Rimless", 2400]],
    Sunglasses: [["Aviator", 900], ["Wayfarer", 1100]],
    Lenses: [["Single vision", 600], ["Blue cut", 1400], ["Progressive", 3500]],
  };
  const [cur, setCur] = useState("Frames");
  const [tried, setTried] = useState<string[]>([]);
  return (
    <Stage hint="Try the frames before you pick one.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GlassesIcon} size={13} className="text-muted-foreground" /> Opticals
        </p>
        <TabBar id="opticals" tabs={Object.keys(types)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {types[cur].map(([n, p]) => (
                <div key={n} className={row}>
                  <span className="text-foreground">{n} ₹{p.toLocaleString("en-IN")}</span>
                  <button onClick={() => setTried((t) => (t.includes(n) ? t.filter((x) => x !== n) : [...t, n]))} className={`${smallBtn} ${tried.includes(n) ? "border-primary text-primary" : ""}`}>{tried.includes(n) ? "Tried" : "Try"}</button>
                </div>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">Tried {tried.length} piece{tried.length === 1 ? "" : "s"}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Footwear: kind tabs; pairs add to the bill. */
export function FootwearTabs() {
  const kinds: Record<string, [string, number][]> = {
    Chappals: [["Rubber pair", 150], ["Leather pair", 450]],
    Shoes: [["Canvas shoes", 600], ["School black", 550], ["Sports", 1400]],
    Sandals: [["Kids sandals", 250], ["Ladies sandals", 400]],
  };
  const [cur, setCur] = useState("Chappals");
  const [pairs, setPairs] = useState<Record<string, number>>({});
  const count = Object.values(pairs).reduce((a, b) => a + b, 0);
  const total = Object.entries(pairs).reduce((s, [k, v]) => {
    const price = Object.values(kinds).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Add pairs to the counter bill.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ShoesIcon} size={13} className="text-muted-foreground" /> Footwear shop
        </p>
        <TabBar id="footwear" tabs={Object.keys(kinds)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {kinds[cur].map(([n, p]) => (
                <button key={n} onClick={() => setPairs((s) => ({ ...s, [n]: (s[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p.toLocaleString("en-IN")}{pairs[n] ? ` x${pairs[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} pair{count === 1 ? "" : "s"} - ₹{total.toLocaleString("en-IN")}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Spice shop: powder tabs; packets add up per 250g. */
export function SpiceShopTabs() {
  const powders: Record<string, [string, number][]> = {
    Powders: [["Chilli 250g", 85], ["Turmeric 250g", 60], ["Dhania 250g", 70]],
    Whole: [["Cardamom 50g", 180], ["Cloves 50g", 90], ["Cinnamon 50g", 60]],
    Masalas: [["Garam masala", 95], ["Rasam powder", 75], ["Bisi bele", 80]],
  };
  const [cur, setCur] = useState("Powders");
  const [bag, setBag] = useState<Record<string, number>>({});
  const count = Object.values(bag).reduce((a, b) => a + b, 0);
  const total = Object.entries(bag).reduce((s, [k, v]) => {
    const price = Object.values(powders).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Fill the month's spice bag.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MortarIcon} size={13} className="text-muted-foreground" /> Spice shop
        </p>
        <TabBar id="spice" tabs={Object.keys(powders)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {powders[cur].map(([n, p]) => (
                <button key={n} onClick={() => setBag((b) => ({ ...b, [n]: (b[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p}{bag[n] ? ` x${bag[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} packet{count === 1 ? "" : "s"} - ₹{total}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Dry fruits: box tabs; grams total at each rate. */
export function DryFruitsTabs() {
  const boxes: Record<string, [string, number][]> = {
    Nuts: [["Kaju 250g", 320], ["Badam 250g", 300], ["Pista 250g", 420]],
    Dried: [["Raisins 250g", 90], ["Dates 500g", 140], ["Anjeer 250g", 350]],
    Seeds: [["Sunflower 250g", 60], ["Pumpkin 250g", 110]],
  };
  const [cur, setCur] = useState("Nuts");
  const [box, setBox] = useState<Record<string, number>>({});
  const count = Object.values(box).reduce((a, b) => a + b, 0);
  const total = Object.entries(box).reduce((s, [k, v]) => {
    const price = Object.values(boxes).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Pack a gift box from the jars.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={JarIcon} size={13} className="text-muted-foreground" /> Dry fruit store
        </p>
        <TabBar id="dryfruit" tabs={Object.keys(boxes)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {boxes[cur].map(([n, p]) => (
                <button key={n} onClick={() => setBox((b) => ({ ...b, [n]: (b[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p}{box[n] ? ` x${box[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} pack{count === 1 ? "" : "s"} - ₹{total.toLocaleString("en-IN")}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Agarbatti: fragrance tabs; packs add to the bundle. */
export function AgarbattiTabs() {
  const frags: Record<string, [string, number][]> = {
    Floral: [["Mogra", 25], ["Rose", 20], ["Jasmine", 25]],
    Woody: [["Sandal", 40], ["Kasturi", 35]],
    Premium: [["Oudh", 80], ["Loban", 60]],
  };
  const [cur, setCur] = useState("Floral");
  const [bundle, setBundle] = useState<Record<string, number>>({});
  const count = Object.values(bundle).reduce((a, b) => a + b, 0);
  const total = Object.entries(bundle).reduce((s, [k, v]) => {
    const price = Object.values(frags).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Bundle the puja room's agarbatti.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PerfumeIcon} size={13} className="text-muted-foreground" /> Agarbatti shop
        </p>
        <TabBar id="agarbatti" tabs={Object.keys(frags)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {frags[cur].map(([n, p]) => (
                <button key={n} onClick={() => setBundle((b) => ({ ...b, [n]: (b[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p}{bundle[n] ? ` x${bundle[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} pack{count === 1 ? "" : "s"} - ₹{total}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
