"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BedDoubleIcon,
  ChefHatIcon,
  FireIcon,
  GemIcon,
  ScissorIcon,
  SteeringIcon,
  TestTube01Icon,
  Tv01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 61 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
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

/* 1. Silk sarees: weave menu sets price; cart counter adds up. */
export function SilkSareeMenu() {
  const weaves: Record<string, number> = { "Ilkal cotton": 900, "Molakalmuru silk": 6500, "Mysore silk": 8200 };
  const [open, setOpen] = useState(false);
  const [weave, setWeave] = useState("Ilkal cotton");
  const [cart, setCart] = useState(0);
  return (
    <Stage hint="Pick a weave and add sarees to the cart.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={GemIcon} size={13} className="text-muted-foreground" /> Handloom house
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Weave: {weave}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(weaves).map(([k, p]) => (
                  <button key={k} onClick={() => { setWeave(k); setOpen(false); }} className={menuItem}>{k} - ₹{p.toLocaleString("en-IN")}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setCart((c) => c + 1)} className={`${smallBtn} w-full justify-center`}>Add to cart - ₹{weaves[weave].toLocaleString("en-IN")}</button>
        {cart > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{cart} saree{cart > 1 ? "s" : ""} in cart</p>}
      </div>
    </Stage>
  );
}

/* 2. Gym batches: slot menu shows trainer and seats; join or leave. */
export function GymBatchMenu() {
  const batches: Record<string, string> = { "6 AM batch": "Trainer Ravi - 4 seats", "7 AM batch": "Trainer Meena - 1 seat", "7 PM batch": "Trainer Ravi - 6 seats" };
  const [open, setOpen] = useState(false);
  const [batch, setBatch] = useState("6 AM batch");
  const [joined, setJoined] = useState(false);
  return (
    <Stage hint="Pick a batch and join it.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FireIcon} size={13} className="text-muted-foreground" /> Iron gym
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{batch}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(batches).map((b) => (
                  <button key={b} onClick={() => { setBatch(b); setOpen(false); }} className={menuItem}>{b}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{batches[batch]}</p>
        <button onClick={() => setJoined((j) => !j)} className={`${smallBtn} w-full justify-center ${joined ? "border-primary text-primary" : ""}`}>{joined ? "Leave batch" : "Join batch"}</button>
        {joined && <p className="pt-1 text-center text-[9.5px] text-primary">Joined {batch}</p>}
      </div>
    </Stage>
  );
}

/* 3. PG rooms: sharing menu sets rent; booking blocks a bed. */
export function PgRoomMenu() {
  const rooms: Record<string, string> = { "Single room": "₹9,500/mo", "Double sharing": "₹6,000/mo", "Triple sharing": "₹4,200/mo" };
  const [open, setOpen] = useState(false);
  const [room, setRoom] = useState("Double sharing");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Pick a sharing type and block your bed.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BedDoubleIcon} size={13} className="text-muted-foreground" /> Lakshmi PG
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{room}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(rooms).map(([k, r]) => (
                  <button key={k} onClick={() => { setRoom(k); setOpen(false); }} className={menuItem}>{k} - {r}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setBooked((b) => !b)} className={`${smallBtn} w-full justify-center ${booked ? "border-primary text-primary" : ""}`}>{booked ? "Release bed" : `Block bed - ${rooms[room]}`}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{room} bed blocked</p>}
      </div>
    </Stage>
  );
}

/* 4. Driving school: slot menu shows the instructor; lessons add up. */
export function DrivingSlotMenu() {
  const slots: Record<string, string> = { "7 AM": "Mohan sir - car 2", "12 PM": "Sunita - car 1", "5 PM": "Mohan sir - car 1" };
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState("7 AM");
  const [lessons, setLessons] = useState(0);
  return (
    <Stage hint="Pick a slot and book driving lessons.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SteeringIcon} size={13} className="text-muted-foreground" /> Maruti driving school
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Slot: {slot}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(slots).map((s) => (
                  <button key={s} onClick={() => { setSlot(s); setOpen(false); }} className={menuItem}>{s} - {slots[s]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setLessons((l) => l + 1)} className={`${smallBtn} w-full justify-center`}>Book lesson - ₹400</button>
        {lessons > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{lessons} lesson{lessons > 1 ? "s" : ""} at {slot}</p>}
      </div>
    </Stage>
  );
}

/* 5. Tiffin plans: plan menu sets the rate; subscribe toggles per plan. */
export function TiffinSubMenu() {
  const plans: Record<string, string> = { "Breakfast only": "₹1,800/mo - idli, dosa", "Lunch only": "₹2,600/mo - meals", "Full day": "₹4,000/mo - 3 meals" };
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("Lunch only");
  const [subs, setSubs] = useState<string[]>([]);
  const has = subs.includes(plan);
  return (
    <Stage hint="Pick a plan and start the tiffin subscription.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ChefHatIcon} size={13} className="text-muted-foreground" /> Gowdru tiffins
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{plan}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(plans).map((p) => (
                  <button key={p} onClick={() => { setPlan(p); setOpen(false); }} className={menuItem}>{p}{subs.includes(p) ? " - active" : ""}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{plans[plan]}</p>
        <button onClick={() => setSubs((s) => (has ? s.filter((x) => x !== plan) : [...s, plan]))} className={`${smallBtn} w-full justify-center ${has ? "border-primary text-primary" : ""}`}>{has ? "Pause plan" : "Start plan"}</button>
      </div>
    </Stage>
  );
}

/* 6. Soil testing: package menu sets the rate; pickup gets a sample id. */
export function SoilTestMenu() {
  const packs: Record<string, string> = { "Basic NPK": "₹300 - 5 days", "Complete + micro": "₹650 - 7 days" };
  const [open, setOpen] = useState(false);
  const [pack, setPack] = useState("Basic NPK");
  const [sample, setSample] = useState<string | null>(null);
  return (
    <Stage hint="Pick a test package and book the sample pickup.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TestTube01Icon} size={13} className="text-muted-foreground" /> Soil health lab
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{pack}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(packs).map(([k, v]) => (
                  <button key={k} onClick={() => { setPack(k); setOpen(false); }} className={menuItem}>{k} - {v}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setSample(`SH-${4400 + (pack.includes("Complete") ? 2 : 1)}`)} className={`${smallBtn} w-full justify-center`}>Book pickup</button>
        {sample && <p className="pt-1 text-center text-[9.5px] text-primary">Sample {sample} - pickup tomorrow</p>}
      </div>
    </Stage>
  );
}

/* 7. Tailor: garment menu sets price and days; orders add up. */
export function TailorOrderMenu() {
  const garments: Record<string, string> = { Shirt: "₹350 - 3 days", Blouse: "₹450 - 4 days", Kurta: "₹550 - 5 days" };
  const [open, setOpen] = useState(false);
  const [garment, setGarment] = useState("Shirt");
  const [orders, setOrders] = useState(0);
  return (
    <Stage hint="Pick a garment and place a stitching order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ScissorIcon} size={13} className="text-muted-foreground" /> Raja tailor
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{garment}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(garments).map(([k, v]) => (
                  <button key={k} onClick={() => { setGarment(k); setOpen(false); }} className={menuItem}>{k} - {v}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setOrders((o) => o + 1)} className={`${smallBtn} w-full justify-center`}>Order {garment.toLowerCase()} - {garments[garment].split(" - ")[0]}</button>
        {orders > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{orders} order{orders > 1 ? "s" : ""} with the tailor</p>}
      </div>
    </Stage>
  );
}

/* 8. Cable repair: issue menu sets the visit fee; booking shows a slot. */
export function CableRepairMenu() {
  const issues: Record<string, string> = { "No signal": "Free visit", "Set-top box": "₹250 visit", "Wiring fault": "₹150 visit" };
  const [open, setOpen] = useState(false);
  const [issue, setIssue] = useState("No signal");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Pick the issue and book a technician visit.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Tv01Icon} size={13} className="text-muted-foreground" /> City cable care
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{issue}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.entries(issues).map(([k, v]) => (
                  <button key={k} onClick={() => { setIssue(k); setOpen(false); }} className={menuItem}>{k} - {v}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setBooked((b) => !b)} className={`${smallBtn} w-full justify-center ${booked ? "border-primary text-primary" : ""}`}>{booked ? "Cancel visit" : `Book - ${issues[issue]}`}</button>
        {booked && <p className="pt-1 text-center text-[9.5px] text-primary">Technician today 4-6 PM</p>}
      </div>
    </Stage>
  );
}
