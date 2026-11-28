"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Baby01Icon,
  BicycleIcon,
  Calendar01Icon,
  File01Icon,
  GraduationCapIcon,
  IdIcon,
  StethoscopeIcon,
  UserAccountIcon,
} from "@hugeicons/core-free-icons";

/* Batch 54 - Overlays. Sheets bottom-up / top-down, modals center        */
/* scale+fade. Every control works. Theme tokens only.                    */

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
      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.28, ease: EASE_OUT }} className="absolute inset-x-2 bottom-2 rounded-t-xl border border-border bg-popover p-3 shadow-xl">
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

/* 1. School pickup: choose who picks up the child, gate pass follows. */
export function SchoolPickupSheet() {
  const people: Record<string, string> = { Appa: "GP-1023", Amma: "GP-1024", Ajja: "GP-1025" };
  const [open, setOpen] = useState(false);
  const [who, setWho] = useState("Appa");
  return (
    <Stage hint="Pick the pickup person: the gate pass code changes.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Baby01Icon} size={13} /> Pickup pass - Diya
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Today at the gate" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(people).map((p) => (
                <button key={p} onClick={() => setWho(p)} className={who === p ? chipOn : chipOff}>{p}</button>
              ))}
            </div>
            <p className="rounded-lg bg-muted/40 px-2 py-2 text-center text-[11px] text-foreground">Show code <span className="font-mono font-bold">{people[who]}</span> at Gate 1 by 3:30 PM</p>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">Photo ID needed for {who}</p>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Pension: scheme chips show amount and credit day. */
export function PensionSchemeSheet() {
  const schemes: Record<string, { amt: number; day: string }> = {
    "Old age": { amt: 1000, day: "5th of month" },
    Widow: { amt: 1200, day: "10th of month" },
    Disability: { amt: 1500, day: "5th of month" },
  };
  const [open, setOpen] = useState(false);
  const [scheme, setScheme] = useState("Old age");
  const [applied, setApplied] = useState<string[]>([]);
  const s = schemes[scheme];
  return (
    <Stage hint="Compare pension schemes and apply at the seva kendra.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={UserAccountIcon} size={13} /> Pension schemes
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Social welfare" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(schemes).map((k) => (
                <button key={k} onClick={() => setScheme(k)} className={scheme === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg border border-border p-2 text-[11px]">
              <div className="flex justify-between"><span className="text-muted-foreground">Monthly</span><span className="font-bold tabular-nums text-foreground">₹{s.amt.toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between pt-0.5"><span className="text-muted-foreground">Credits on</span><span className="text-foreground">{s.day}</span></div>
            </div>
            <button onClick={() => setApplied((a) => (a.includes(scheme) ? a : [...a, scheme]))} disabled={applied.includes(scheme)} className={`${applied.includes(scheme) ? chipOff : chipOn} w-full disabled:opacity-50`}>
              {applied.includes(scheme) ? "Applied - visit seva kendra" : `Apply for ${scheme} pension`}
            </button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Bhoomi record: survey picker shows the RTC details. */
export function BhoomiRecordModal() {
  const surveys: Record<string, { owner: string; acres: string }> = {
    "S.No 42/1": { owner: "Lakshman Gowda", acres: "2.4 acres, ragi" },
    "S.No 42/2": { owner: "Lakshman Gowda", acres: "1.1 acres, coconut" },
    "S.No 43": { owner: "Kenchappa", acres: "3.0 acres, mulberry" },
  };
  const [open, setOpen] = useState(false);
  const [sur, setSur] = useState("S.No 42/1");
  const [saved, setSaved] = useState(false);
  const s = surveys[sur];
  return (
    <Stage hint="Pick a survey number: the RTC card updates.">
      <button onClick={() => { setOpen(true); setSaved(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={File01Icon} size={13} /> Bhoomi RTC
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Land records" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(surveys).map((k) => (
                <button key={k} onClick={() => { setSur(k); setSaved(false); }} className={sur === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-[11px]">
              <p className="font-semibold text-foreground">{s.owner}</p>
              <p className="text-muted-foreground">{s.acres} - mutation done</p>
            </div>
            <button onClick={() => setSaved(true)} className={`${saved ? chipOff : chipOn} w-full`}>{saved ? "RTC downloaded" : "Download RTC"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Cycle rental: hub chips show rate; unlock gives a code. */
export function CycleRentSheet() {
  const hubs: Record<string, { rate: number; bikes: number }> = {
    "Metro gate": { rate: 15, bikes: 6 },
    "Lake park": { rate: 20, bikes: 2 },
    "Bus stand": { rate: 15, bikes: 9 },
  };
  const [open, setOpen] = useState(false);
  const [hub, setHub] = useState("Metro gate");
  const [unlocked, setUnlocked] = useState(false);
  const h = hubs[hub];
  return (
    <Stage hint="Choose a hub, then unlock a cycle with the code.">
      <button onClick={() => { setOpen(true); setUnlocked(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={BicycleIcon} size={13} /> Rent a cycle
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Yulu-style hubs" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(hubs).map((k) => (
                <button key={k} onClick={() => { setHub(k); setUnlocked(false); }} className={hub === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[11px] text-foreground">₹{h.rate}/hr - {h.bikes} cycles at {hub}</p>
            <button onClick={() => setUnlocked(true)} disabled={unlocked} className={`${unlocked ? chipOff : chipOn} w-full disabled:opacity-60`}>
              {unlocked ? `Unlock code ${hub.length}4${h.bikes}1` : "Unlock a cycle"}
            </button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Scholarship: scheme chips show eligibility and amount. */
export function ScholarshipModal() {
  const schemes: Record<string, { amt: number; who: string }> = {
    "Merit": { amt: 12000, who: "80%+ in boards" },
    "OBC post-matric": { amt: 8000, who: "Family income < 2.5L" },
    "Sports quota": { amt: 15000, who: "State-level player" },
  };
  const [open, setOpen] = useState(false);
  const [scheme, setScheme] = useState("Merit");
  const [applied, setApplied] = useState(false);
  const s = schemes[scheme];
  return (
    <Stage hint="Find the scholarship that fits, then apply.">
      <button onClick={() => { setOpen(true); setApplied(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={GraduationCapIcon} size={13} /> Scholarships
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Apply by Dec 31" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(schemes).map((k) => (
                <button key={k} onClick={() => { setScheme(k); setApplied(false); }} className={scheme === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <p className="text-center text-[15px] font-bold tabular-nums text-foreground">₹{s.amt.toLocaleString("en-IN")}/year</p>
            <p className="pb-2 text-center text-[10px] text-muted-foreground">{s.who}</p>
            <button onClick={() => setApplied(true)} className={`${applied ? chipOff : chipOn} w-full`}>{applied ? "Application submitted" : `Apply for ${scheme}`}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Vet visit: pet and service chips price the home visit. */
export function VetVisitSheet() {
  const pets = ["Bruno (dog)", "Milli (cat)", "Coco (bird)"];
  const services: Record<string, number> = { Vaccine: 800, Checkup: 500, Grooming: 1200 };
  const [open, setOpen] = useState(false);
  const [pet, setPet] = useState(pets[0]);
  const [svc, setSvc] = useState("Checkup");
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Pick the pet and service, then book the visit.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={StethoscopeIcon} size={13} /> Vet home visit
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Dr. Ananya's clinic" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10px] font-semibold text-muted-foreground">Pet</p>
            <div className="mb-2 flex flex-wrap gap-1">
              {pets.map((p) => (
                <button key={p} onClick={() => setPet(p)} className={pet === p ? chipOn : chipOff}>{p.split(" ")[0]}</button>
              ))}
            </div>
            <p className="mb-1 text-[10px] font-semibold text-muted-foreground">Service</p>
            <div className="mb-2 flex gap-1">
              {Object.keys(services).map((k) => (
                <button key={k} onClick={() => setSvc(k)} className={svc === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <button onClick={() => { setBooked(`${pet.split(" ")[0]} - ${svc}, Saturday 10 AM`); setOpen(false); }} className={`${chipOn} w-full`}>Book visit - ₹{services[svc]}</button>
          </Sheet>
        )}
      </AnimatePresence>
      {booked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Booked: {booked}</p>}
    </Stage>
  );
}

/* 7. Aadhaar update: field chips show fee and appointment. */
export function AadhaarUpdateSheet() {
  const fields: Record<string, { fee: number; doc: string }> = {
    Address: { fee: 50, doc: "Rental agreement" },
    Mobile: { fee: 50, doc: "OTP on new number" },
    Photo: { fee: 100, doc: "Taken at centre" },
  };
  const [open, setOpen] = useState(false);
  const [field, setField] = useState("Address");
  const [booked, setBooked] = useState<string | null>(null);
  const f = fields[field];
  return (
    <Stage hint="Pick what to update: fee and document follow.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={IdIcon} size={13} /> Update Aadhaar
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Aadhaar seva kendra" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(fields).map((k) => (
                <button key={k} onClick={() => setField(k)} className={field === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-[11px]">
              <p className="text-foreground">Fee: <span className="font-bold tabular-nums">₹{f.fee}</span></p>
              <p className="text-muted-foreground">Bring: {f.doc}</p>
            </div>
            <button onClick={() => { setBooked(`${field} update, Dec 2, 11 AM`); setOpen(false); }} className={`${chipOn} w-full`}>Book appointment</button>
          </Sheet>
        )}
      </AnimatePresence>
      {booked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Booked: {booked}</p>}
    </Stage>
  );
}

/* 8. Wedding hall: hall chips show capacity and rent. */
export function WeddingHallSheet() {
  const halls: Record<string, { cap: number; rent: number }> = {
    "Main mantapa": { cap: 800, rent: 150000 },
    "Mini hall": { cap: 250, rent: 60000 },
    "Lawn": { cap: 1200, rent: 200000 },
  };
  const [open, setOpen] = useState(false);
  const [hall, setHall] = useState("Main mantapa");
  const [blocked, setBlocked] = useState<string | null>(null);
  const h = halls[hall];
  return (
    <Stage hint="Compare halls and block the wedding date.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Calendar01Icon} size={13} /> Kalyana mantapa
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Shubham convention" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(halls).map((k) => (
                <button key={k} onClick={() => setHall(k)} className={hall === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <div className="mb-2 rounded-lg border border-border p-2 text-[11px]">
              <div className="flex justify-between"><span className="text-muted-foreground">Guests</span><span className="tabular-nums text-foreground">{h.cap.toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between pt-0.5"><span className="text-muted-foreground">Rent / day</span><span className="font-bold tabular-nums text-primary">₹{h.rent.toLocaleString("en-IN")}</span></div>
            </div>
            <button onClick={() => { setBlocked(`${hall}, Feb 14`); setOpen(false); }} className={`${chipOn} w-full`}>Block Feb 14</button>
          </Sheet>
        )}
      </AnimatePresence>
      {blocked && !open && <p className="absolute bottom-8 text-[10px] text-muted-foreground">Blocked: {blocked}</p>}
    </Stage>
  );
}
