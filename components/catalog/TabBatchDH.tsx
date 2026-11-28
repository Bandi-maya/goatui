"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CurtainsIcon,
  Dress01Icon,
  PackageIcon,
  Shirt01Icon,
  Sofa01Icon,
  TShirtIcon,
  Home03Icon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 111 - Tabs. Garment and fabric care services: layoutId pill         */
/* indicator, keyed panels, every tab switch and control really works.       */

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

function TabBar({ id, tabs, active, onPick }: { id: string; tabs: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div className="flex w-full max-w-[280px] gap-1 rounded-lg border border-border bg-muted/50 p-1">
      {tabs.map((t, i) => (
        <button key={t} onClick={() => onPick(i)} className="relative flex-1 rounded-md px-2 py-1 text-[10px] font-medium">
          {active === i && (
            <motion.span layoutId={id} className="absolute inset-0 rounded-md bg-card shadow-sm" transition={{ duration: 0.22, ease: EASE_OUT }} />
          )}
          <span className={`relative ${active === i ? "text-foreground" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function Panel({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div
      key={k}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className="w-full max-w-[280px] rounded-xl border border-border bg-card p-3 text-card-foreground"
    >
      {children}
    </motion.div>
  );
}

function Row({ a, b, c }: { a: string; b: string; c?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
      <span className="font-medium">{a}</span>
      <span className="text-muted-foreground">{b}</span>
      {c && <span className="font-semibold">{c}</span>}
    </div>
  );
}

function BookRows({ rows, label }: { rows: [string, string, string][]; label: string }) {
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <>
      {rows.map(([a, b, c]) => (
        <div key={a} className="flex items-center justify-between border-b border-border py-1 text-[11px] last:border-0">
          <span className="font-medium">{a}</span>
          <span className="text-muted-foreground">{c}</span>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => setBooked(booked === a ? null : a)}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${booked === a ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}
          >
            {booked === a ? label : b}
          </motion.button>
        </div>
      ))}
    </>
  );
}


export function IroningStallTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Shirt", "₹8", "per piece"], ["Saree", "₹30", "with roll"], ["Suit", "₹60", "two piece"]];
  const bk: [string, string, string][] = [["Morning pickup", "Book", "8 to 10 AM"], ["Evening pickup", "Book", "5 to 7 PM"], ["Doorstep drop", "Book", "same day"]];
  const c = [["Flat 4B", "3 shirts", "ready 6 PM"], ["House 12", "5 pieces", "ready tomorrow"], ["Shop 7", "bulk 20", "ready Friday"]];
  return (
    <Stage hint="Rates, pickup and queue really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Shirt01Icon} size={14} />Ironing stall</div>
        <TabBar id="ironingstalltabs" tabs={["Rates", "Pickup", "Queue"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function DryCleanTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Suit", "₹250", "two piece"], ["Sherwani", "₹400", "full set"], ["Lehenga", "₹500", "heavy work"]];
  const bk: [string, string, string][] = [["Same day", "Book", "+₹100"], ["Next day", "Book", "free"], ["Wedding rush", "Book", "6 hours"]];
  const c = [["Tag 214", "in wash", "ready Sat"], ["Tag 215", "pressing", "ready today"], ["Tag 216", "stain check", "ready Mon"]];
  return (
    <Stage hint="Rates, express and status really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Dress01Icon} size={14} />Dry clean shop</div>
        <TabBar id="drycleantabs" tabs={["Rates", "Express", "Status"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function WashFoldTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["5 kg bag", "₹250", "wash and fold"], ["10 kg bag", "₹450", "wash and fold"], ["Monthly", "₹1,600", "40 kg"]];
  const bk: [string, string, string][] = [["Mon pickup", "Book", "7 to 9 AM"], ["Wed pickup", "Book", "7 to 9 AM"], ["Sat pickup", "Book", "8 to 11 AM"]];
  const c = [["Order 51", "washing", "delivery Tue"], ["Order 52", "drying", "delivery today"], ["Order 53", "picked", "delivery Thu"]];
  return (
    <Stage hint="Plans, slots and orders really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={TShirtIcon} size={14} />Wash and fold</div>
        <TabBar id="washfoldtabs" tabs={["Plans", "Slots", "Orders"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function SofaCleaningTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["3 seater", "₹600", "shampoo"], ["5 seater", "₹900", "shampoo"], ["Leather sofa", "₹1,200", "polish"]];
  const bk: [string, string, string][] = [["Tomorrow", "Book", "10 AM"], ["This weekend", "Book", "11 AM"], ["Next week", "Book", "flexible"]];
  const c = [["Flat 9A", "3 seater", "done Oct"], ["Villa 3", "5 seater", "done Sep"], ["Shop 2", "chairs 8", "done Aug"]];
  return (
    <Stage hint="Jobs, slots and history really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Sofa01Icon} size={14} />Sofa cleaning</div>
        <TabBar id="sofacleaningtabs" tabs={["Jobs", "Slots", "History"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function CurtainWashTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Door curtain", "₹120", "per piece"], ["Window curtain", "₹90", "per piece"], ["Heavy drape", "₹200", "per piece"]];
  const bk: [string, string, string][] = [["Pickup", "Book", "next morning"], ["Rehang service", "Book", "₹150"], ["Express", "Book", "24 hours"]];
  const c = [["Lot 31", "washing", "ready Fri"], ["Lot 32", "ironing", "ready today"], ["Lot 33", "picked", "ready Sun"]];
  return (
    <Stage hint="Rates, pickup and status really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={CurtainsIcon} size={14} />Curtain wash</div>
        <TabBar id="curtainwashtabs" tabs={["Rates", "Pickup", "Status"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function BlanketCleanTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Single blanket", "₹150", "wash"], ["Double blanket", "₹250", "wash"], ["Quilt", "₹350", "dry clean"]];
  const bk: [string, string, string][] = [["Winter pack", "Book", "3 pieces"], ["Summer store", "Book", "vacuum bag"], ["Festival batch", "Book", "5 pieces"]];
  const c = [["Batch 8", "drying", "ready Wed"], ["Batch 9", "washing", "ready Thu"], ["Batch 10", "packed", "ready today"]];
  return (
    <Stage hint="Rates, season and orders really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={PackageIcon} size={14} />Blanket cleaning</div>
        <TabBar id="blanketcleantabs" tabs={["Rates", "Season", "Orders"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function ShoeCleanTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Sports shoes", "₹180", "deep clean"], ["Leather shoes", "₹250", "polish"], ["Sneakers", "₹300", "restore"]];
  const bk: [string, string, string][] = [["Sole whitening", "Book", "+₹80"], ["Deodorise", "Book", "+₹50"], ["Waterproof", "Book", "+₹120"]];
  const c = [["Pair 41", "cleaning", "ready Sat"], ["Pair 42", "drying", "ready today"], ["Pair 43", "polish", "ready Mon"]];
  return (
    <Stage hint="Rates, add-ons and queue really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={ShoppingBag01Icon} size={14} />Shoe cleaning</div>
        <TabBar id="shoecleantabs" tabs={["Rates", "Add-ons", "Queue"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
export function HomeLinenTabs() {
  const [t, setT] = useState(0);
  const a: [string, string, string][] = [["Bedsheet", "₹60", "wash and iron"], ["Pillow cover", "₹20", "wash and iron"], ["Towel set", "₹80", "wash and fold"]];
  const bk: [string, string, string][] = [["Weekly plan", "Book", "₹300"], ["Fortnight plan", "Book", "₹550"], ["Monthly plan", "Book", "₹1,000"]];
  const c = [["Home 21", "washing", "ready Tue"], ["Home 22", "ironing", "ready today"], ["Home 23", "picked", "ready Fri"]];
  return (
    <Stage hint="Rates, plans and orders really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Home03Icon} size={14} />Home linen care</div>
        <TabBar id="homelinentabs" tabs={["Rates", "Plans", "Orders"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={a} label="Added" />}
            {t === 1 && <BookRows rows={bk} label="Booked" />}
            {t === 2 && c.map(([x, y, z]) => <Row key={x} a={x} b={y} c={z} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
