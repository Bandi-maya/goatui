"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CookieIcon,
  EggIcon,
  NotebookIcon,
  SproutIcon,
  Store01Icon,
  TeaIcon,
  TentIcon,
  WheatIcon,
} from "@hugeicons/core-free-icons";

/* Batch 67 - Tabs. Kowalski: layoutId pill, keyed panels, ease-out,      */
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

/* 1. Tea stall: time-of-day tabs; tapping an item builds the order. */
export function TeaStallTabs() {
  const menu: Record<string, [string, number][]> = {
    Morning: [["Idli vada", 30], ["Poori", 35], ["Tea", 10]],
    Evening: [["Bajji", 15], ["Bonda", 15], ["Filter coffee", 15]],
    Snacks: [["Samosa", 12], ["Kachori", 12], ["Sweet bun", 10]],
  };
  const [cur, setCur] = useState("Morning");
  const [order, setOrder] = useState<Record<string, number>>({});
  const count = Object.values(order).reduce((a, b) => a + b, 0);
  const total = Object.entries(order).reduce((s, [k, v]) => {
    const price = Object.values(menu).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Tap items across the day to build one order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TeaIcon} size={13} className="text-muted-foreground" /> Corner tea stall
        </p>
        <TabBar id="tea" tabs={Object.keys(menu)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {menu[cur].map(([n, p]) => (
                <button key={n} onClick={() => setOrder((o) => ({ ...o, [n]: (o[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p}{order[n] ? ` x${order[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} item{count === 1 ? "" : "s"} - ₹{total}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2. Kirana khata: udhar rows clear into the paid tab. */
export function KiranaKhataTabs() {
  const [cur, setCur] = useState("Udhar");
  const [udhar, setUdhar] = useState<[string, number][]>([["Shankar", 240], ["Lakshmamma", 180], ["Rafiq", 320]]);
  const [paid, setPaid] = useState<[string, number][]>([]);
  const cleared = paid.reduce((s, [, a]) => s + a, 0);
  const clear = (name: string) => {
    const entry = udhar.find(([n]) => n === name);
    if (!entry) return;
    setUdhar((u) => u.filter(([n]) => n !== name));
    setPaid((p) => [...p, entry]);
  };
  return (
    <Stage hint="Clear a khata line and see it move to paid.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={NotebookIcon} size={13} className="text-muted-foreground" /> Khata book
        </p>
        <TabBar id="khata" tabs={["Udhar", "Paid", "Month"]} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            {cur === "Udhar" && (
              <div className="space-y-1">
                {udhar.length === 0 && <p className="py-2 text-center text-[10px] text-muted-foreground">All khata cleared</p>}
                {udhar.map(([n, a]) => (
                  <div key={n} className={row}>
                    <span className="text-foreground">{n} ₹{a}</span>
                    <button onClick={() => clear(n)} className={smallBtn}>Clear</button>
                  </div>
                ))}
              </div>
            )}
            {cur === "Paid" && (
              <div className="space-y-1">
                {paid.length === 0 && <p className="py-2 text-center text-[10px] text-muted-foreground">Nothing cleared yet</p>}
                {paid.map(([n, a]) => (
                  <div key={n} className={row}><span className="text-foreground">{n}</span><span className="text-primary">₹{a} paid</span></div>
                ))}
              </div>
            )}
            {cur === "Month" && (
              <p className="py-2 text-center text-[10.5px] text-foreground">{paid.length} cleared - ₹{cleared} this month</p>
            )}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Atta chakki: grain tabs; each adds kilos at its own rate. */
export function AttaChakkiTabs() {
  const rates: Record<string, number> = { Wheat: 4, Ragi: 5, Jowar: 4 };
  const [cur, setCur] = useState("Wheat");
  const [kg, setKg] = useState<Record<string, number>>({});
  const qty = kg[cur] || 0;
  return (
    <Stage hint="Each grain grinds at its own rate per kilo.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={WheatIcon} size={13} className="text-muted-foreground" /> Atta chakki
        </p>
        <TabBar id="chakki" tabs={Object.keys(rates)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{cur} - ₹{rates[cur]}/kg grinding</p>
            <button onClick={() => setKg((k) => ({ ...k, [cur]: (k[cur] || 0) + 5 }))} className={`${smallBtn} w-full justify-center`}>Add 5 kg {cur.toLowerCase()}</button>
            {qty > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{qty} kg {cur.toLowerCase()} - ₹{qty * rates[cur]}</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Sweet shop: counter tabs; tapping a tray adds to the box. */
export function SweetShopTabs() {
  const menu: Record<string, [string, number][]> = {
    Sweets: [["Mysore pak", 40], ["Jalebi", 30], ["Laddu", 25]],
    Savouries: [["Mixture", 20], ["Chakli", 15], ["Khara sev", 15]],
    Festival: [["Holige", 35], ["Kajjaya", 20], ["Shenga chikki", 10]],
  };
  const [cur, setCur] = useState("Sweets");
  const [box, setBox] = useState<Record<string, number>>({});
  const count = Object.values(box).reduce((a, b) => a + b, 0);
  const total = Object.entries(box).reduce((s, [k, v]) => {
    const price = Object.values(menu).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Fill one box from any counter.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CookieIcon} size={13} className="text-muted-foreground" /> Sweet stall
        </p>
        <TabBar id="sweet" tabs={Object.keys(menu)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {menu[cur].map(([n, p]) => (
                <button key={n} onClick={() => setBox((b) => ({ ...b, [n]: (b[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p}{box[n] ? ` x${box[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} item{count === 1 ? "" : "s"} in box - ₹{total}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5. Chicken shop: stock tabs; each adds weight at its own rate. */
export function ChickenShopTabs() {
  const rates: Record<string, [string, number]> = { Broiler: ["kg", 220], Country: ["kg", 380], Eggs: ["dozen", 72] };
  const [cur, setCur] = useState("Broiler");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [unit, rate] = rates[cur];
  const q = qty[cur] || 0;
  return (
    <Stage hint="Weigh out broiler, country chicken or eggs.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={EggIcon} size={13} className="text-muted-foreground" /> Chicken shop
        </p>
        <TabBar id="chicken" tabs={Object.keys(rates)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{cur} - ₹{rate}/{unit}</p>
            <button onClick={() => setQty((s) => ({ ...s, [cur]: (s[cur] || 0) + 1 }))} className={`${smallBtn} w-full justify-center`}>Add 1 {unit}</button>
            {q > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{q} {unit} {cur.toLowerCase()} - ₹{q * rate}</p>}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6. Tent house: category tabs; adding items books the set. */
export function TentHouseTabs() {
  const items: Record<string, [string, number][]> = {
    Tents: [["Shamiana 20x20", 3000], ["Pandal 40x60", 12000]],
    Chairs: [["Plastic chair", 8], ["Sofa pair", 500], ["Mandap chairs", 200]],
    Extras: [["Lighting set", 1500], ["Carpet 100ft", 800], ["Fan x4", 600]],
  };
  const [cur, setCur] = useState("Tents");
  const [booked, setBooked] = useState<string[]>([]);
  return (
    <Stage hint="Add what the function needs, category by category.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TentIcon} size={13} className="text-muted-foreground" /> Tent house
        </p>
        <TabBar id="tent" tabs={Object.keys(items)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {items[cur].map(([n, p]) => (
                <div key={n} className={row}>
                  <span className="text-foreground">{n} ₹{p.toLocaleString("en-IN")}</span>
                  <button onClick={() => setBooked((b) => (b.includes(n) ? b.filter((x) => x !== n) : [...b, n]))} className={`${smallBtn} ${booked.includes(n) ? "border-primary text-primary" : ""}`}>{booked.includes(n) ? "Added" : "Add"}</button>
                </div>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{booked.length} item{booked.length === 1 ? "" : "s"} booked</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Seed store: crop tabs; packets total up per crop. */
export function SeedStoreTabs() {
  const seeds: Record<string, [string, number][]> = {
    Cotton: [["RCH-2 Bt", 780], ["Jadoo", 850]],
    Paddy: [["MTU-1010", 320], ["Sonam", 350], ["Jaya", 300]],
    Veg: [["Tomato hybrid", 150], ["Bendi", 60], ["Chilli", 90]],
  };
  const [cur, setCur] = useState("Cotton");
  const [qty, setQty] = useState<Record<string, number>>({});
  const count = Object.values(qty).reduce((a, b) => a + b, 0);
  const total = Object.entries(qty).reduce((s, [k, v]) => {
    const price = Object.values(seeds).flat().find(([n]) => n === k)?.[1] || 0;
    return s + price * v;
  }, 0);
  return (
    <Stage hint="Pick varieties and count the packets.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SproutIcon} size={13} className="text-muted-foreground" /> Seed store
        </p>
        <TabBar id="seed" tabs={Object.keys(seeds)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {seeds[cur].map(([n, p]) => (
                <button key={n} onClick={() => setQty((s) => ({ ...s, [n]: (s[n] || 0) + 1 }))} className={`${row} w-full text-left`}>
                  <span className="text-foreground">{n}</span>
                  <span className="text-muted-foreground">₹{p}{qty[n] ? ` x${qty[n]}` : ""}</span>
                </button>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} pkt{count === 1 ? "" : "s"} - ₹{total.toLocaleString("en-IN")}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 8. Furniture mart: room tabs; asking pins the piece. */
export function FurnitureMartTabs() {
  const goods: Record<string, [string, number][]> = {
    Chairs: [["Plastic deluxe", 450], ["Cushioned", 1800], ["Rocking", 5200]],
    Tables: [["Study table", 2400], ["Dining 4-seat", 9500], ["Folding", 1100]],
    Almirah: [["Steel 2-door", 8900], ["Wooden 3-door", 15500]],
  };
  const [cur, setCur] = useState("Chairs");
  const [asked, setAsked] = useState<string[]>([]);
  return (
    <Stage hint="Ask the rate on pieces you like.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Store01Icon} size={13} className="text-muted-foreground" /> Furniture mart
        </p>
        <TabBar id="furniture" tabs={Object.keys(goods)} cur={cur} set={setCur} />
        <AnimatePresence mode="wait">
          <Panel k={cur}>
            <div className="space-y-1">
              {goods[cur].map(([n, p]) => (
                <div key={n} className={row}>
                  <span className="text-foreground">{n} ₹{p.toLocaleString("en-IN")}</span>
                  <button onClick={() => setAsked((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]))} className={`${smallBtn} ${asked.includes(n) ? "border-primary text-primary" : ""}`}>{asked.includes(n) ? "Asked" : "Ask rate"}</button>
                </div>
              ))}
            </div>
            <p className="pt-1.5 text-center text-[10px] font-bold text-primary">Asked on {asked.length} piece{asked.length === 1 ? "" : "s"}</p>
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
