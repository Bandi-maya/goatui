"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  CakeIcon,
  HammerIcon,
  Mosque01Icon,
  PackageOpenIcon,
  ScissorIcon,
  TruckIcon,
  Tv01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 66 - Overlays. Kowalski: sheets slide bottom-up, close top-down; */
/* modals scale+fade. Every control works. Theme tokens only.             */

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

const triggerBtn = "flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all active:scale-95";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";
const chipOn = `${chip} bg-primary text-primary-foreground`;
const chipOff = `${chip} bg-muted text-muted-foreground`;

function Sheet({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.28, ease: EASE_OUT }} className="absolute inset-x-2 bottom-2 z-10 rounded-t-xl border border-border bg-popover p-3 shadow-xl">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-border" />
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Close</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.22, ease: EASE_OUT }} className="absolute z-10 w-[230px] rounded-xl border border-border bg-popover p-3 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Close</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

/* 1. Prayer times: sheet lists today's wakt; alarm toggle per prayer. */
export function MosqueWaktSheet() {
  const prayers: [string, string][] = [["Fajr", "5:42 AM"], ["Zuhr", "12:30 PM"], ["Maghrib", "6:15 PM"]];
  const [open, setOpen] = useState(false);
  const [alarms, setAlarms] = useState<string[]>([]);
  return (
    <Stage hint="Open today's times and set alarms.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Mosque01Icon} size={13} /> Prayer times
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Today - Masjid-e-Noor" onClose={() => setOpen(false)}>
            <div className="space-y-1">
              {prayers.map(([p, t]) => (
                <div key={p} className="flex items-center justify-between rounded-lg border border-border px-2 py-1.5 text-[11px]">
                  <span className="text-foreground">{p} - {t}</span>
                  <button onClick={() => setAlarms((a) => (a.includes(p) ? a.filter((x) => x !== p) : [...a, p]))} className={`${smallBtn} ${alarms.includes(p) ? "border-primary text-primary" : ""}`}>{alarms.includes(p) ? "Alarm on" : "Set alarm"}</button>
                </div>
              ))}
            </div>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{alarms.length} alarm{alarms.length === 1 ? "" : "s"} set</p>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Bakery counter: item chips total the box; bill prints the count. */
export function BakeryCounterModal() {
  const items: Record<string, number> = { "Veg puff": 20, "Khara bun": 15, "Dilkush": 25 };
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((s, [k, v]) => s + items[k] * v, 0);
  return (
    <Stage hint="Add items to the box and bill it.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={CakeIcon} size={13} /> Bakery counter
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Evening batch" onClose={() => setOpen(false)}>
            <div className="mb-2 space-y-1">
              {Object.keys(items).map((k) => (
                <div key={k} className="flex items-center justify-between rounded-lg border border-border px-2 py-1 text-[11px]">
                  <span className="text-foreground">{k} ₹{items[k]}</span>
                  <button onClick={() => setCart((c) => ({ ...c, [k]: (c[k] || 0) + 1 }))} className={smallBtn}>+{cart[k] ? ` ${cart[k]}` : ""}</button>
                </div>
              ))}
            </div>
            <p className="text-center text-[10px] font-bold text-primary">{count} item{count === 1 ? "" : "s"} - ₹{total}</p>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Cable packs: pack chips set the price; activate flips the plan. */
export function CablePackSheet() {
  const packs: Record<string, string> = { Basic: "₹220/mo - 120 channels", Family: "₹350/mo - 240 channels", Sports: "₹450/mo - all sports" };
  const [open, setOpen] = useState(false);
  const [pack, setPack] = useState("Family");
  const [active, setActive] = useState("Basic");
  return (
    <Stage hint="Pick a pack and switch the connection.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Tv01Icon} size={13} /> Change pack
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Cable packs" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(packs).map((p) => (
                <button key={p} onClick={() => setPack(p)} className={pack === p ? chipOn : chipOff}>{p}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{packs[pack]}</p>
            <button onClick={() => setActive(pack)} disabled={active === pack} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{active === pack ? `Active - ${pack}` : `Switch to ${pack}`}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Mason quote: work chips set the rate; calling books the visit. */
export function MasonQuoteSheet() {
  const works: Record<string, string> = { "Wall repair": "₹450/day", "Floor tiles": "₹35/sq ft", "Bathroom redo": "₹28,000 full" };
  const [open, setOpen] = useState(false);
  const [work, setWork] = useState("Wall repair");
  const [called, setCalled] = useState(false);
  return (
    <Stage hint="Pick the work and call the mason for a visit.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={HammerIcon} size={13} /> Mason quote
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Chowdappa mason" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(works).map((w) => (
                <button key={w} onClick={() => setWork(w)} className={work === w ? chipOn : chipOff}>{w}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{works[work]}</p>
            <button onClick={() => setCalled(true)} disabled={called} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{called ? "Visit fixed - Sun 9 AM" : "Call for site visit"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Tuition enquiry: class chips; sending prints an enquiry id. */
export function TuitionEnquiryModal() {
  const classes = ["8th-9th", "10th", "PUC"];
  const [open, setOpen] = useState(false);
  const [cls, setCls] = useState("10th");
  const [eid, setEid] = useState<string | null>(null);
  return (
    <Stage hint="Pick a class and send the enquiry.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Book02Icon} size={13} /> Tuition enquiry
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Vani tutorials" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {classes.map((c) => (
                <button key={c} onClick={() => setCls(c)} className={cls === c ? chipOn : chipOff}>{c}</button>
              ))}
            </div>
            <button onClick={() => setEid(`ENQ-${5200 + classes.indexOf(cls)}`)} className={`${smallBtn} w-full justify-center`}>Send enquiry</button>
            {eid && <p className="pt-1 text-center text-[9.5px] text-primary">{eid} - {cls} batch</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Tailor measure: garment chips; confirming books the home visit. */
export function TailorMeasureSheet() {
  const garments = ["Blouse", "Kurta", "Pant"];
  const [open, setOpen] = useState(false);
  const [g, setG] = useState("Blouse");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Pick a garment and book the measuring visit.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={ScissorIcon} size={13} /> Home measurement
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Measure at home" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {garments.map((x) => (
                <button key={x} onClick={() => setG(x)} className={g === x ? chipOn : chipOff}>{x}</button>
              ))}
            </div>
            <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? `${g} - visit Sat 4 PM` : `Book visit for ${g.toLowerCase()}`}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Tractor rent: HP and hour chips total the rent; booking works. */
export function TractorRentSheet() {
  const [open, setOpen] = useState(false);
  const [hp, setHp] = useState("35 HP");
  const [hours, setHours] = useState(2);
  const [booked, setBooked] = useState<string | null>(null);
  const rate = hp === "35 HP" ? 700 : 950;
  return (
    <Stage hint="Pick the tractor and hours, then book.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={TruckIcon} size={13} /> Rent tractor
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Tractor rent" onClose={() => setOpen(false)}>
            <div className="mb-1 flex gap-1">
              {["35 HP", "50 HP"].map((h) => (
                <button key={h} onClick={() => setHp(h)} className={hp === h ? chipOn : chipOff}>{h} - ₹{h === "35 HP" ? 700 : 950}/hr</button>
              ))}
            </div>
            <div className="mb-2 flex gap-1">
              {[2, 4, 8].map((h) => (
                <button key={h} onClick={() => setHours(h)} className={hours === h ? chipOn : chipOff}>{h} hrs</button>
              ))}
            </div>
            <button onClick={() => setBooked(`${hp}, ${hours} hrs - ₹${(rate * hours).toLocaleString("en-IN")}`)} className={`${smallBtn} w-full justify-center`}>Book ₹{(rate * hours).toLocaleString("en-IN")}</button>
            {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Jaggery order: grade chips set the rate; tins add up. */
export function JaggeryOrderSheet() {
  const grades: Record<string, number> = { "A-grade blocks": 55, "Powder jaggery": 48, "Liquid (kakvi)": 62 };
  const [open, setOpen] = useState(false);
  const [grade, setGrade] = useState("A-grade blocks");
  const [kg, setKg] = useState(0);
  return (
    <Stage hint="Pick a grade and add kilos to the order.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={PackageOpenIcon} size={13} /> Jaggery order
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Athani jaggery" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(grades).map((g) => (
                <button key={g} onClick={() => setGrade(g)} className={grade === g ? chipOn : chipOff}>{g} ₹{grades[g]}/kg</button>
              ))}
            </div>
            <button onClick={() => setKg((k) => k + 5)} className={`${smallBtn} w-full justify-center`}>Add 5 kg</button>
            {kg > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{kg} kg {grade.toLowerCase()} - ₹{(grades[grade] * kg).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
