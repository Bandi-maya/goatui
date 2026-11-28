"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BatteryFullIcon,
  Car01Icon,
  DrillIcon,
  HammerIcon,
  Motorbike01Icon,
  ToolsIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 107 - Tabs. Auto spare and repair workshops: layoutId pill         */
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


export function SparePartsTabs() {
  const [t, setT] = useState(0);
  const parts: [string, string, string][] = [["Clutch plate", "₹1,450", "Alto, Swift"], ["Brake pads set", "₹850", "front pair"], ["Headlamp assy", "₹2,200", "with bulb"]];
  const order: [string, string, string][] = [["Order from depot", "Book", "2 days"], ["Used part check", "Book", "warranty 15 days"], ["Home delivery", "Book", "within town"]];
  const stock = [["Filters", "in stock", "60 pcs"], ["Cables", "in stock", "120 pcs"], ["Suspension", "order only", "3 days"]];
  return (
    <Stage hint="Parts, ordering and stock really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={ToolsIcon} size={14} />Auto spare parts</div>
        <TabBar id="spare" tabs={["Parts", "Order", "Stock"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={parts} label="Added" />}
            {t === 1 && <BookRows rows={order} label="Booked" />}
            {t === 2 && stock.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function BatteryShopTabs() {
  const [t, setT] = useState(0);
  const bats: [string, string, string][] = [["Car 35 Ah", "₹4,200", "36 mo warranty"], ["Bike 4 Ah", "₹950", "18 mo warranty"], ["Inverter 150 Ah", "₹13,500", "48 mo warranty"]];
  const services: [string, string, string][] = [["Free fitting", "Book", "with purchase"], ["Old battery buyback", "Book", "₹300 credit"], ["Charging check", "Book", "free test"]];
  const due = [["Swift KA09", "due Jan", "34 months old"], ["Activa KA05", "weak", "charge test"], ["Home inverter", "ok", "serviced Oct"]];
  return (
    <Stage hint="Batteries, services and due list swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={BatteryFullIcon} size={14} />Battery shop</div>
        <TabBar id="battery" tabs={["Batteries", "Services", "Due list"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={bats} label="Added" />}
            {t === 1 && <BookRows rows={services} label="Booked" />}
            {t === 2 && due.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function PunctureShopTabs() {
  const [t, setT] = useState(0);
  const jobs: [string, string, string][] = [["Cycle puncture", "₹40", "15 min"], ["Bike puncture", "₹120", "tube patch"], ["Car tubeless", "₹250", "mushroom plug"]];
  const extras: [string, string, string][] = [["New tube bike", "Book", "₹280 fitted"], ["Valve change", "Book", "₹60"], ["Nitrogen fill", "Book", "₹20 per tyre"]];
  const queue = [["Bike 5123", "patching", "10 min"], ["Scooty 8890", "tube out", "next"], ["Car 4415", "waiting", "plug kit ready"]];
  return (
    <Stage hint="Jobs, extras and queue really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Motorbike01Icon} size={14} />Puncture shop</div>
        <TabBar id="puncture" tabs={["Jobs", "Extras", "Queue"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={jobs} label="Done" />}
            {t === 1 && <BookRows rows={extras} label="Booked" />}
            {t === 2 && queue.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function LatheWorkTabs() {
  const [t, setT] = useState(0);
  const jobs: [string, string, string][] = [["Bushes turning", "₹300", "per piece"], ["Shaft repair", "₹800", "build up + turn"], ["Thread cutting", "₹150", "per bolt"]];
  const material: [string, string, string][] = [["MS rod 25 mm", "Book", "₹90 per kg"], ["Brass rod", "Book", "₹620 per kg"], ["EN8 shaft", "Book", "₹140 per kg"]];
  const board = [["Pump shaft", "turning", "due 4 PM"], ["Grinder bush", "next", "2 pieces"], ["Auger flight", "queued", "Monday"]];
  return (
    <Stage hint="Lathe jobs, material and board swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={DrillIcon} size={14} />Lathe workshop</div>
        <TabBar id="lathe" tabs={["Jobs", "Material", "Board"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={jobs} label="Booked" />}
            {t === 1 && <BookRows rows={material} label="Added" />}
            {t === 2 && board.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function BoringWorkTabs() {
  const [t, setT] = useState(0);
  const jobs: [string, string, string][] = [["Block boring", "₹1,800", "per cylinder"], ["Head facing", "₹600", "skim cut"], ["Valve seat cut", "₹400", "per seat"]];
  const engine: [string, string, string][] = [["Full engine rebore", "Book", "₹6,500"], ["Crank grinding", "Book", "₹3,200"], ["Pressure test", "Book", "₹500"]];
  const board = [["Omni engine", "boring", "due today"], ["Tractor block", "queued", "4 cylinders"], ["Bike head", "facing", "ready"]];
  return (
    <Stage hint="Boring jobs, engine work and board swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={DrillIcon} size={14} />Boring works</div>
        <TabBar id="boring" tabs={["Jobs", "Engine", "Board"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={jobs} label="Booked" />}
            {t === 1 && <BookRows rows={engine} label="Booked" />}
            {t === 2 && board.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function CarDentingTabs() {
  const [t, setT] = useState(0);
  const panels: [string, string, string][] = [["Door dent", "₹1,500", "with paint"], ["Fender dent", "₹1,200", "tinkering"], ["Bumper repair", "₹900", "plastic weld"]];
  const paint: [string, string, string][] = [["Touch up", "Book", "₹500"], ["Full panel paint", "Book", "₹2,800"], ["Full car paint", "Book", "₹28,000"]];
  const board = [["Swift white", "dent pull", "due 6 PM"], ["i20 silver", "paint booth", "tomorrow"], ["Auto black", "polish", "ready"]];
  return (
    <Stage hint="Panels, paint jobs and board really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Car01Icon} size={14} />Denting and painting</div>
        <TabBar id="dent" tabs={["Denting", "Paint", "Board"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={panels} label="Booked" />}
            {t === 1 && <BookRows rows={paint} label="Booked" />}
            {t === 2 && board.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function RadiatorRepairTabs() {
  const [t, setT] = useState(0);
  const jobs: [string, string, string][] = [["Leak soldering", "₹450", "copper core"], ["Core replacement", "₹2,800", "new core"], ["Flush and clean", "₹350", "chemical wash"]];
  const parts: [string, string, string][] = [["Radiator cap", "Book", "₹120"], ["Coolant 1 l", "Book", "₹280"], ["Fan belt", "Book", "₹350"]];
  const board = [["Lorry radiator", "soldering", "due 5 PM"], ["Jeep core", "recoring", "2 days"], ["Car flush", "ready", "washed"]];
  return (
    <Stage hint="Radiator jobs, parts and board swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={Wrench01Icon} size={14} />Radiator works</div>
        <TabBar id="radiator" tabs={["Jobs", "Parts", "Board"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={jobs} label="Booked" />}
            {t === 1 && <BookRows rows={parts} label="Added" />}
            {t === 2 && board.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

export function SilencerShopTabs() {
  const [t, setT] = useState(0);
  const jobs: [string, string, string][] = [["Silencer weld", "₹250", "crack fix"], ["New silencer bike", "₹1,400", "fitted"], ["Car exhaust assy", "₹4,800", "with gasket"]];
  const mods: [string, string, string][] = [["Free flow filter", "Book", "₹1,200"], ["Bend pipe", "Book", "₹800"], ["Heat wrap", "Book", "₹600"]];
  const board = [["Bullet 350", "welding", "due 3 PM"], ["Civic exhaust", "fitting", "next"], ["Auto silencer", "ready", "tested"]];
  return (
    <Stage hint="Exhaust jobs, mods and board really swap per tab.">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground"><HugeiconsIcon icon={HammerIcon} size={14} />Silencer shop</div>
        <TabBar id="silencer" tabs={["Jobs", "Mods", "Board"]} active={t} onPick={setT} />
        <AnimatePresence mode="wait">
          <Panel k={String(t)}>
            {t === 0 && <BookRows rows={jobs} label="Booked" />}
            {t === 1 && <BookRows rows={mods} label="Added" />}
            {t === 2 && board.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}
          </Panel>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
