"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BananaIcon,
  BicycleIcon,
  CarrotIcon,
  DropletIcon,
  IceCream01Icon,
  MobileProtectionIcon,
  NotebookIcon,
  Scissor01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 77 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
/* press scale, transform-only. Every menu choice really changes state.   */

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
const menuBox = "absolute left-0 right-0 top-6 z-10 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18, ease: EASE_OUT }} style={{ transformOrigin: "top right" }} className={menuBox} onMouseLeave={onClose}>
      {children}
    </motion.div>
  );
}

/* 1. Bicycle service: job menu sets the estimate; cycles taken in. */
export function BicycleServiceMenu() {
  const jobs: Record<string, string> = { "Gear tune": "cable + set, ₹150", "Brake set": "pads + wire, ₹120", "Full service": "wash + oil + tune, ₹350" };
  const [open, setOpen] = useState(false);
  const [job, setJob] = useState("Gear tune");
  const [taken, setTaken] = useState(0);
  return (
    <Stage hint="Pick the job and take the cycle in.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BicycleIcon} size={13} className="text-muted-foreground" /> Bicycle service
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{job}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(jobs).map((j) => (
                  <button key={j} onClick={() => { setJob(j); setOpen(false); }} className={menuItem}>{j}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{jobs[job]}</p>
        <button onClick={() => setTaken((t) => t + 1)} className={`${smallBtn} w-full justify-center`}>Take a cycle for {job}</button>
        {taken > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{taken} cycle{taken === 1 ? "" : "s"} in for {job}</p>}
      </div>
    </Stage>
  );
}

/* 2. Barbershop: cut menu sets the rate; the chair fills up. */
export function BarbershopMenu() {
  const cuts: Record<string, number> = { Haircut: 80, Shave: 40, "Head massage": 150 };
  const [open, setOpen] = useState(false);
  const [cut, setCut] = useState("Haircut");
  const [served, setServed] = useState(0);
  return (
    <Stage hint="Pick the cut and seat the customer.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Scissor01Icon} size={13} className="text-muted-foreground" /> Barbershop
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{cut}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(cuts).map((c) => (
                  <button key={c} onClick={() => { setCut(c); setOpen(false); }} className={menuItem}>{c} - ₹{cuts[c]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setServed((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Seat for {cut} - ₹{cuts[cut]}</button>
        {served > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{served} {cut} done - ₹{(served * cuts[cut]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Fruit cart: fruit menu sets the rate; kilos weigh out. */
export function FruitCartMenu() {
  const fruits: Record<string, number> = { "Mango (dozen)": 300, "Banana (dozen)": 60, "Apple (kg)": 180 };
  const [open, setOpen] = useState(false);
  const [fruit, setFruit] = useState("Mango (dozen)");
  const [units, setUnits] = useState(0);
  return (
    <Stage hint="Pick the fruit and weigh it out.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BananaIcon} size={13} className="text-muted-foreground" /> Fruit cart
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{fruit}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(fruits).map((f) => (
                  <button key={f} onClick={() => { setFruit(f); setOpen(false); }} className={menuItem}>{f} - ₹{fruits[f]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setUnits((u) => u + 1)} className={`${smallBtn} w-full justify-center`}>Weigh 1 {fruit}</button>
        {units > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{units} x {fruit} - ₹{(units * fruits[fruit]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Vegetable cart: veg menu sets the rate; baskets fill up. */
export function VegetableCartMenu() {
  const veg: Record<string, number> = { "Tomato (kg)": 40, "Onion (kg)": 35, "Potato (kg)": 30 };
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState("Tomato (kg)");
  const [kg, setKg] = useState(0);
  return (
    <Stage hint="Pick the vegetable and fill the basket.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CarrotIcon} size={13} className="text-muted-foreground" /> Vegetable cart
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{item}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(veg).map((v) => (
                  <button key={v} onClick={() => { setItem(v); setOpen(false); }} className={menuItem}>{v} - ₹{veg[v]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setKg((k) => k + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 kg of {item}</button>
        {kg > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{kg} kg {item} - ₹{(kg * veg[item]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 5. Ice cream cart: treat menu sets the price; pieces hand out. */
export function IceCreamCartMenu() {
  const treats: Record<string, number> = { Cone: 30, Cup: 40, Kulfi: 25 };
  const [open, setOpen] = useState(false);
  const [treat, setTreat] = useState("Kulfi");
  const [sold, setSold] = useState(0);
  return (
    <Stage hint="Pick the treat and hand it out.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={IceCream01Icon} size={13} className="text-muted-foreground" /> Ice cream cart
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{treat}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(treats).map((t) => (
                  <button key={t} onClick={() => { setTreat(t); setOpen(false); }} className={menuItem}>{t} - ₹{treats[t]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setSold((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Hand out 1 {treat}</button>
        {sold > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{sold} {treat} sold - ₹{(sold * treats[treat]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. Phone accessory: item menu sets the price; pieces fitted. */
export function PhoneAccessoryMenu() {
  const items: Record<string, number> = { "Back case": 199, "Tempered glass": 99, "Vinyl skin": 149 };
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState("Tempered glass");
  const [fitted, setFitted] = useState(0);
  return (
    <Stage hint="Pick the accessory and fit it on.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MobileProtectionIcon} size={13} className="text-muted-foreground" /> Phone accessory
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{item}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(items).map((it) => (
                  <button key={it} onClick={() => { setItem(it); setOpen(false); }} className={menuItem}>{it} - ₹{items[it]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setFitted((f) => f + 1)} className={`${smallBtn} w-full justify-center`}>Fit 1 {item}</button>
        {fitted > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{fitted} {item} fitted - ₹{(fitted * items[item]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Stationery shop: item menu sets the price; the bag fills. */
export function StationeryShopMenu() {
  const items: Record<string, number> = { "Notebook 200pg": 60, "Ball pen": 10, Eraser: 5 };
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState("Notebook 200pg");
  const [bag, setBag] = useState(0);
  return (
    <Stage hint="Pick the item and drop it in the bag.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={NotebookIcon} size={13} className="text-muted-foreground" /> Stationery shop
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{item}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(items).map((it) => (
                  <button key={it} onClick={() => { setItem(it); setOpen(false); }} className={menuItem}>{it} - ₹{items[it]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setBag((b) => b + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 {item}</button>
        {bag > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{bag} {item} in bag - ₹{(bag * items[item]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 8. Tender coconut: drink menu sets the price; coconuts open up. */
export function TenderCoconutMenu() {
  const drinks: Record<string, number> = { Coconut: 40, Sharbat: 20, "Lime soda": 15 };
  const [open, setOpen] = useState(false);
  const [drink, setDrink] = useState("Coconut");
  const [served, setServed] = useState(0);
  return (
    <Stage hint="Pick the drink and serve it cold.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Tender coconut
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{drink}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(drinks).map((d) => (
                  <button key={d} onClick={() => { setDrink(d); setOpen(false); }} className={menuItem}>{d} - ₹{drinks[d]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setServed((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Serve 1 {drink}</button>
        {served > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{served} {drink} served - ₹{(served * drinks[drink]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
