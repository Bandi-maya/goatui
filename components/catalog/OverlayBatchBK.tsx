"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BedDoubleIcon,
  BicycleIcon,
  Book02Icon,
  Car01Icon,
  File01Icon,
  PackageIcon,
  PenTool01Icon,
  ShoppingBasket01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 62 - Overlays. Kowalski: sheets slide bottom-up, close top-down; */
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

/* 1. PG vacate: date chips set the notice day; deposit note follows. */
export function PgVacateSheet() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState("15th");
  const [served, setServed] = useState(false);
  return (
    <Stage hint="Pick a vacate date and serve the notice.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={BedDoubleIcon} size={13} /> Vacate notice
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Vacate notice" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {["15th", "30th"].map((d) => (
                <button key={d} onClick={() => setDay(d)} className={day === d ? chipOn : chipOff}>Move out {d}</button>
              ))}
            </div>
            <button onClick={() => setServed(true)} disabled={served} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{served ? "Notice served" : `Serve notice - ${day}`}</button>
            {served && <p className="pt-1 text-center text-[9.5px] text-primary">Deposit ₹5,000 refunded by {day}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Library return: modal shows due and fine; returning clears it. */
export function LibraryReturnModal() {
  const [open, setOpen] = useState(false);
  const [fine, setFine] = useState(12);
  return (
    <Stage hint="Return the overdue book and clear the fine.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Book02Icon} size={13} /> Return book
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Return book" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10.5px] text-foreground">Kusumagraj - Vishakha</p>
            <p className="mb-2 text-[10.5px] text-muted-foreground">{fine > 0 ? `6 days late - fine ₹${fine}` : "Returned on record"}</p>
            <button onClick={() => setFine(0)} disabled={fine === 0} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{fine > 0 ? "Return and pay ₹12" : "Returned"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Fertilizer shop: product and bag chips total the bill. */
export function FertilizerShopSheet() {
  const products: Record<string, number> = { "Urea 45kg": 266, "DAP 50kg": 1350, "Complex 50kg": 1470 };
  const [open, setOpen] = useState(false);
  const [prod, setProd] = useState("Urea 45kg");
  const [bags, setBags] = useState(1);
  const [bought, setBought] = useState<string | null>(null);
  const total = products[prod] * bags;
  return (
    <Stage hint="Pick a product and bag count, then bill it.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={ShoppingBasket01Icon} size={13} /> Fertilizer bill
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Fertilizer" onClose={() => setOpen(false)}>
            <div className="mb-1 flex flex-wrap gap-1">
              {Object.keys(products).map((p) => (
                <button key={p} onClick={() => setProd(p)} className={prod === p ? chipOn : chipOff}>{p} ₹{products[p]}</button>
              ))}
            </div>
            <div className="mb-2 flex gap-1">
              {[1, 2, 4].map((b) => (
                <button key={b} onClick={() => setBags(b)} className={bags === b ? chipOn : chipOff}>{b} bag{b > 1 ? "s" : ""}</button>
              ))}
            </div>
            <button onClick={() => setBought(`${bags}x ${prod} - ₹${total.toLocaleString("en-IN")}`)} className={`${smallBtn} w-full justify-center`}>Bill ₹{total.toLocaleString("en-IN")}</button>
            {bought && <p className="pt-1 text-center text-[9.5px] text-primary">{bought}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Cycle puncture: repair chips set the price; mechanic ETA shows. */
export function CyclePunctureSheet() {
  const repairs: Record<string, number> = { "Patch fix": 30, "New tube": 180, "Both wheels": 330 };
  const [open, setOpen] = useState(false);
  const [fix, setFix] = useState("Patch fix");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Pick the repair and call the puncture shop.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={BicycleIcon} size={13} /> Puncture help
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Puncture repair" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(repairs).map((r) => (
                <button key={r} onClick={() => setFix(r)} className={fix === r ? chipOn : chipOff}>{r} ₹{repairs[r]}</button>
              ))}
            </div>
            <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? "Mechanic coming" : `Book - ₹${repairs[fix]}`}</button>
            {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{fix} - arrives in 20 min</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Tattoo consent: design chips and age gate before consent. */
export function TattooConsentModal() {
  const designs = ["Om motif", "Peacock", "Name script"];
  const [open, setOpen] = useState(false);
  const [design, setDesign] = useState("Peacock");
  const [adult, setAdult] = useState(false);
  const [signed, setSigned] = useState(false);
  return (
    <Stage hint="Pick a design, confirm age, then sign the consent.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={PenTool01Icon} size={13} /> Consent form
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Tattoo consent" onClose={() => setOpen(false)}>
            <div className="mb-1 flex flex-wrap gap-1">
              {designs.map((d) => (
                <button key={d} onClick={() => setDesign(d)} className={design === d ? chipOn : chipOff}>{d}</button>
              ))}
            </div>
            <button onClick={() => setAdult((a) => !a)} className={`${smallBtn} mb-2 w-full justify-start ${adult ? "border-primary text-primary" : ""}`}>{adult ? "✓ " : ""}I am 18 or older</button>
            <button onClick={() => setSigned(true)} disabled={!adult || signed} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{signed ? `Signed - ${design}` : "Sign consent"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Courier pickup: address and time chips; schedule prints an id. */
export function CourierPickupSheet() {
  const [open, setOpen] = useState(false);
  const [addr, setAddr] = useState("Home");
  const [slot, setSlot] = useState("2-4 PM");
  const [pid, setPid] = useState<string | null>(null);
  return (
    <Stage hint="Pick address and slot, then schedule the pickup.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={PackageIcon} size={13} /> Schedule pickup
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Pickup" onClose={() => setOpen(false)}>
            <div className="mb-1 flex gap-1">
              {["Home", "Shop"].map((a) => (
                <button key={a} onClick={() => setAddr(a)} className={addr === a ? chipOn : chipOff}>{a}</button>
              ))}
            </div>
            <div className="mb-2 flex gap-1">
              {["10-12", "2-4 PM", "5-7 PM"].map((s) => (
                <button key={s} onClick={() => setSlot(s)} className={slot === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <button onClick={() => setPid(`PK-${9200 + addr.length}`)} className={`${smallBtn} w-full justify-center`}>Schedule</button>
            {pid && <p className="pt-1 text-center text-[9.5px] text-primary">{pid} - {addr}, {slot}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Ration complaint: issue chips; submit prints a complaint id. */
export function RationComplaintModal() {
  const issues = ["Weighing short", "Poor quality", "Overbilling"];
  const [open, setOpen] = useState(false);
  const [issue, setIssue] = useState("Weighing short");
  const [cid, setCid] = useState<string | null>(null);
  return (
    <Stage hint="Pick the issue and file it with the food dept.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={File01Icon} size={13} /> FPS complaint
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Complaint" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {issues.map((i) => (
                <button key={i} onClick={() => setIssue(i)} className={issue === i ? chipOn : chipOff}>{i}</button>
              ))}
            </div>
            <button onClick={() => setCid(`FD-${3300 + issues.indexOf(issue)}`)} className={`${smallBtn} w-full justify-center`}>Submit complaint</button>
            {cid && <p className="pt-1 text-center text-[9.5px] text-primary">{cid} - {issue}</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Driving test: slot and vehicle chips; booking prints a token. */
export function DrivingTestSheet() {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState("10 AM");
  const [veh, setVeh] = useState("Own car");
  const [token, setToken] = useState<string | null>(null);
  const fee = veh === "Own car" ? 300 : 800;
  return (
    <Stage hint="Pick slot and vehicle, then book the test.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Car01Icon} size={13} /> Book DL test
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="DL test" onClose={() => setOpen(false)}>
            <div className="mb-1 flex gap-1">
              {["10 AM", "12 PM", "3 PM"].map((s) => (
                <button key={s} onClick={() => setSlot(s)} className={slot === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <div className="mb-2 flex gap-1">
              {["Own car", "School car"].map((v) => (
                <button key={v} onClick={() => setVeh(v)} className={veh === v ? chipOn : chipOff}>{v}</button>
              ))}
            </div>
            <button onClick={() => setToken(`DLT-${slot === "10 AM" ? 81 : slot === "12 PM" ? 82 : 83}`)} className={`${smallBtn} w-full justify-center`}>Book ₹{fee}</button>
            {token && <p className="pt-1 text-center text-[9.5px] text-primary">{token} - {slot}, {veh}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
