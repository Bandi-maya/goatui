"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ChickenThighsIcon,
  EggIcon,
  EggsIcon,
  Leaf01Icon,
  PackageIcon,
  TruckIcon,
} from "@hugeicons/core-free-icons";

/* Batch 103 - Tabs. Poultry and small livestock farms: layoutId pill        */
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

export function BroilerFarmTabs() {
  const [t, setT] = useState(0);
  const batches: [string, string, string][] = [["Batch 12 - 1,200 birds", "Sell", "day 38"], ["Batch 13 - 1,500 birds", "Sell", "day 21"], ["Batch 14 - 1,000 birds", "Sell", "day 5"]];
  const feed: [string, string, string][] = [["Starter feed", "₹1,850", "50 kg bag"], ["Finisher feed", "₹1,720", "50 kg bag"], ["Pre-starter", "₹2,100", "25 kg bag"]];
  const health = [["Vaccination", "Lasota due", "day 28"], ["Weight check", "2.1 kg avg", "on target"], ["Litter change", "rice husk", "weekly"]];
  return (
    <Stage hint="Batches, feed and health really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={ChickenThighsIcon} size={14} />Broiler farm</div>
        <TabBar id="broiler" tabs={["Batches", "Feed", "Health"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={batches} label="Sold" />}
            {t === 1 && <BookRows rows={feed} label="Added" />}
            {t === 2 && health.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function LayerFarmTabs() {
  const [t, setT] = useState(0);
  const eggs: [string, string, string][] = [["Today collection", "4,120 eggs", "86% lay"], ["Trays packed", "137 trays", "30 each"], ["Cracked lot", "210 eggs", "discounted"]];
  const sale: [string, string, string][] = [["Hotel supply", "Book", "₹5.40 per egg"], ["Shop retail", "Book", "₹6 per egg"], ["Hatching eggs", "Book", "₹14 per egg"]];
  const shed = [["Shed A", "4,800 layers", "86% laying"], ["Shed B", "4,200 layers", "81% laying"], ["Shed C", "moulting", "rest week"]];
  return (
    <Stage hint="Collection, sale channels and sheds swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={EggsIcon} size={14} />Layer farm</div>
        <TabBar id="layer" tabs={["Eggs", "Sale", "Sheds"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && eggs.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 1 && <BookRows rows={sale} label="Booked" />}
            {t === 2 && shed.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function GoatFarmTabs() {
  const [t, setT] = useState(0);
  const herd: [string, string, string][] = [["Tellicherry doe", "Tag", "2 years"], ["Boer cross buck", "Tag", "breeding"], ["Osmanabadi kid", "Tag", "3 months"]];
  const works: [string, string, string][] = [["Deworming", "Book", "this week"], ["Hoof trim", "Book", "12 goats"], ["Shed cleaning", "Book", "daily wage"]];
  const milk = [["Morning milking", "6.2 l", "8 does"], ["Evening milking", "5.8 l", "8 does"], ["Sold to dairy", "11 l", "₹48/l"]];
  return (
    <Stage hint="Herd, farm works and milk really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Leaf01Icon} size={14} />Goat farm</div>
        <TabBar id="goat" tabs={["Herd", "Works", "Milk"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={herd} label="Tagged" />}
            {t === 1 && <BookRows rows={works} label="Booked" />}
            {t === 2 && milk.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CountryChickenTabs() {
  const [t, setT] = useState(0);
  const birds: [string, string, string][] = [["Nattu kozhi hen", "₹450", "free range"], ["Nattu kozhi cock", "₹650", "breeding"], ["2-month chicks", "₹180", "vaccinated"]];
  const orders: [string, string, string][] = [["Home delivery", "Book", "cleaned and cut"], ["Farm pickup", "Book", "live birds"], ["Bulk 20 birds", "Book", "hotel order"]];
  const eggs = [["Country eggs", "₹12 each", "brown shell"], ["Today", "46 eggs", "collected"], ["Brooding hens", "6 hens", "on eggs"]];
  return (
    <Stage hint="Birds, orders and eggs really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={ChickenThighsIcon} size={14} />Country chicken yard</div>
        <TabBar id="nattu" tabs={["Birds", "Orders", "Eggs"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={birds} label="Sold" />}
            {t === 1 && <BookRows rows={orders} label="Booked" />}
            {t === 2 && eggs.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function DuckFarmTabs() {
  const [t, setT] = useState(0);
  const flock: [string, string, string][] = [["Vigova ducks", "Tag", "egg line"], ["White Pekin", "Tag", "meat line"], ["Ducklings 200", "Tag", "2 weeks"]];
  const pond: [string, string, string][] = [["Pond cleaning", "Book", "before rains"], ["Feed mixing", "Book", "snail + bran"], ["Water change", "Book", "weekly"]];
  const eggs = [["Duck eggs", "₹15 each", "large"], ["Today", "88 eggs", "collected"], ["Pickle lot", "300 eggs", "salted"]];
  return (
    <Stage hint="Flock, pond works and eggs really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={EggIcon} size={14} />Duck farm</div>
        <TabBar id="duck" tabs={["Flock", "Pond", "Eggs"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={flock} label="Tagged" />}
            {t === 1 && <BookRows rows={pond} label="Booked" />}
            {t === 2 && eggs.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function QuailFarmTabs() {
  const [t, setT] = useState(0);
  const eggs: [string, string, string][] = [["Quail eggs", "₹2 each", "speckled"], ["Tray of 50", "₹90", "bulk"], ["Hatching eggs", "₹4 each", "fertile"]];
  const birds: [string, string, string][] = [["Layer quail", "Book", "₹40 each"], ["Meat quail", "Book", "₹55 each"], ["Day-old chick", "Book", "₹12 each"]];
  const setup = [["Cage 500 birds", "in use", "4 tiers"], ["Brooder room", "running", "37.5 C"], ["Egg room", "cool", "18 C"]];
  return (
    <Stage hint="Eggs, birds and setup really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={EggsIcon} size={14} />Quail farm</div>
        <TabBar id="quail" tabs={["Eggs", "Birds", "Setup"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={eggs} label="Sold" />}
            {t === 1 && <BookRows rows={birds} label="Booked" />}
            {t === 2 && setup.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function HatcheryTabs() {
  const [t, setT] = useState(0);
  const batches: [string, string, string][] = [["Giriraja chicks", "Book", "₹32 each"], ["Vanaraja chicks", "Book", "₹30 each"], ["Broiler chicks", "Book", "₹38 each"]];
  const machine = [["Setter 1", "day 15", "10,000 eggs"], ["Hatcher 2", "day 20", "due Sunday"], ["Setter 3", "empty", "cleaning"]];
  const orders = [["Farmer Ravi", "500 chicks", "packed"], ["Farm trust", "1,000 chicks", "Tuesday"], ["Shop order", "200 chicks", "delivered"]];
  return (
    <Stage hint="Chick batches, machines and orders swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={PackageIcon} size={14} />Poultry hatchery</div>
        <TabBar id="hatch" tabs={["Chicks", "Machines", "Orders"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={batches} label="Booked" />}
            {t === 1 && machine.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 2 && orders.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function EggDeliveryTabs() {
  const [t, setT] = useState(0);
  const routes: [string, string, string][] = [["Market road", "40 trays", "done"], ["College hostel", "60 trays", "on the way"], ["Hotel lane", "25 trays", "next"]];
  const packs: [string, string, string][] = [["Tray of 30", "Book", "₹165"], ["Half tray 15", "Book", "₹90"], ["Farm box 100", "Book", "₹520"]];
  const vehicle = [["Tempo 1", "on route", "fuel ok"], ["Bike carrier", "garage", "puncture"], ["Cycle cart", "standby", "market only"]];
  return (
    <Stage hint="Routes, packs and vehicles really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={TruckIcon} size={14} />Egg delivery round</div>
        <TabBar id="eggroute" tabs={["Routes", "Packs", "Vehicle"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && routes.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
            {t === 1 && <BookRows rows={packs} label="Booked" />}
            {t === 2 && vehicle.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
