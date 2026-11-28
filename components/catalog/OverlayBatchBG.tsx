"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AmbulanceIcon,
  Book01Icon,
  DropletIcon,
  ScaleIcon,
  SecurityCheckIcon,
  TramIcon,
  TruckIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 58 - Overlays. Kowalski: sheets slide bottom-up, close top-down; */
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

/* 1. Ambulance: type chips set fare; confirm shows the ETA. */
export function AmbulanceBookSheet() {
  const types: Record<string, { fare: number; eta: string }> = { "BLS van": { fare: 1200, eta: "8 min away" }, "ALS unit": { fare: 2500, eta: "14 min away" } };
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("BLS van");
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Stage hint="Open the sheet, pick a unit type and confirm.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={AmbulanceIcon} size={13} /> Call ambulance
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Ambulance" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(types).map((t) => (
                <button key={t} onClick={() => setType(t)} className={type === t ? chipOn : chipOff}>{t} ₹{types[t].fare}</button>
              ))}
            </div>
            <button onClick={() => setBooked(`${type} - ${types[type].eta}`)} className={`${smallBtn} w-full justify-center`}>Confirm ₹{types[type].fare}</button>
            {booked && <p className="pt-1 text-center text-[9.5px] text-primary">{booked}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Court summon: modal shows case and date; acknowledge records it. */
export function CourtSummonModal() {
  const [open, setOpen] = useState(false);
  const [acked, setAcked] = useState(false);
  return (
    <Stage hint="Read the summon and acknowledge receipt.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={ScaleIcon} size={13} /> Summon received
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Court summon" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10.5px] text-foreground">Case CC-2214/26 - civil court, hall 3</p>
            <p className="mb-2 text-[10.5px] text-muted-foreground">Appear on Jan 12, 10:30 AM</p>
            <button onClick={() => setAcked(true)} disabled={acked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{acked ? "Acknowledged" : "Acknowledge"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Bus ticket: route and seat chips; booking prints a code. */
export function BusTicketSheet() {
  const routes = ["Tumakuru", "Chitradurga"];
  const [open, setOpen] = useState(false);
  const [route, setRoute] = useState("Tumakuru");
  const [seats, setSeats] = useState(1);
  const [code, setCode] = useState<string | null>(null);
  const fare = (route === "Tumakuru" ? 95 : 160) * seats;
  return (
    <Stage hint="Pick route and seats, then book the ticket.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={TruckIcon} size={13} /> Book bus ticket
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Bus ticket" onClose={() => setOpen(false)}>
            <div className="mb-1 flex gap-1">
              {routes.map((r) => (
                <button key={r} onClick={() => setRoute(r)} className={route === r ? chipOn : chipOff}>{r}</button>
              ))}
            </div>
            <div className="mb-2 flex gap-1">
              {[1, 2, 3].map((s) => (
                <button key={s} onClick={() => setSeats(s)} className={seats === s ? chipOn : chipOff}>{s} seat{s > 1 ? "s" : ""}</button>
              ))}
            </div>
            <button onClick={() => setCode(`TKT-${7300 + seats}`)} className={`${smallBtn} w-full justify-center`}>Pay ₹{fare}</button>
            {code && <p className="pt-1 text-center text-[9.5px] text-primary">{code} - {route}, {seats} seat{seats > 1 ? "s" : ""}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Flood alert: level modal lists safe spots; mark yourself safe. */
export function FloodAlertModal() {
  const [open, setOpen] = useState(false);
  const [safe, setSafe] = useState(false);
  return (
    <Stage hint="Open the alert and mark yourself safe.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={DropletIcon} size={13} /> Rain alert
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Orange alert" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10.5px] text-foreground">Heavy rain till 9 PM, low-lying areas</p>
            <p className="mb-2 text-[10.5px] text-muted-foreground">Safe spots: school hall, library first floor</p>
            <button onClick={() => setSafe((s) => !s)} className={`${smallBtn} w-full justify-center ${safe ? "border-primary text-primary" : ""}`}>{safe ? "Marked safe" : "I am safe"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Admission: class chips and document checklist, then apply. */
export function SchoolAdmissionModal() {
  const classes = ["LKG", "UKG", "1st std"];
  const docs = ["Birth cert", "Aadhaar", "Photo"];
  const [open, setOpen] = useState(false);
  const [cls, setCls] = useState("UKG");
  const [checked, setChecked] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const ready = checked.length === docs.length;
  const toggle = (d: string) => setChecked((c) => (c.includes(d) ? c.filter((x) => x !== d) : [...c, d]));
  return (
    <Stage hint="Tick all documents, pick a class and apply.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Book01Icon} size={13} /> Admission form
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Admission" onClose={() => setOpen(false)}>
            <div className="mb-1 flex gap-1">
              {classes.map((c) => (
                <button key={c} onClick={() => setCls(c)} className={cls === c ? chipOn : chipOff}>{c}</button>
              ))}
            </div>
            <div className="mb-2 space-y-1">
              {docs.map((d) => (
                <button key={d} onClick={() => toggle(d)} className={`${smallBtn} w-full justify-start ${checked.includes(d) ? "border-primary text-primary" : ""}`}>{checked.includes(d) ? "✓ " : ""}{d}</button>
              ))}
            </div>
            <button onClick={() => setDone(true)} disabled={!ready || done} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{done ? `Applied - ${cls}` : `Apply for ${cls}`}</button>
            {!ready && !done && <p className="pt-1 text-center text-[9px] text-muted-foreground">{checked.length}/3 documents</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Gram sabha: agenda sheet; attending count goes up on confirm. */
export function PanchayatSabhaSheet() {
  const agenda = ["Road repair fund", "Water tank timing", "Street lights"];
  const [open, setOpen] = useState(false);
  const [going, setGoing] = useState(false);
  return (
    <Stage hint="Open the agenda and confirm your attendance.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={UserGroupIcon} size={13} /> Gram sabha - Sun 11 AM
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Agenda" onClose={() => setOpen(false)}>
            <div className="mb-2 space-y-1">
              {agenda.map((a, i) => (
                <p key={a} className="rounded-md bg-muted/40 px-2 py-1 text-[10.5px] text-foreground">{i + 1}. {a}</p>
              ))}
            </div>
            <button onClick={() => setGoing((g) => !g)} className={`${smallBtn} w-full justify-center ${going ? "border-primary text-primary" : ""}`}>{going ? "Attending" : "I will attend"}</button>
            <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{going ? 61 : 60} attending</p>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Crop insurance: crop chips set the premium; insure gives a policy id. */
export function CropInsuranceSheet() {
  const crops: Record<string, number> = { Ragi: 340, Paddy: 510 };
  const [open, setOpen] = useState(false);
  const [crop, setCrop] = useState("Ragi");
  const [policy, setPolicy] = useState<string | null>(null);
  return (
    <Stage hint="Pick a crop and insure this season's acreage.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={SecurityCheckIcon} size={13} /> PMFBY cover
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Crop insurance" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {Object.keys(crops).map((c) => (
                <button key={c} onClick={() => setCrop(c)} className={crop === c ? chipOn : chipOff}>{c} ₹{crops[c]}/acre</button>
              ))}
            </div>
            <button onClick={() => setPolicy(`PMFBY-${crop === "Ragi" ? 2210 : 2233}`)} className={`${smallBtn} w-full justify-center`}>Insure 2 acres - ₹{crops[crop] * 2}</button>
            {policy && <p className="pt-1 text-center text-[9.5px] text-primary">Policy {policy} active</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. PNR status: modal shows coach/seat; refresh flips chart status. */
export function TrainPnrModal() {
  const [open, setOpen] = useState(false);
  const [charted, setCharted] = useState(false);
  return (
    <Stage hint="Check the PNR and refresh for the chart status.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={TramIcon} size={13} /> PNR 452-8813207
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="PNR status" onClose={() => setOpen(false)}>
            <p className="mb-1 text-[10.5px] text-foreground">S4 - 32, side lower</p>
            <p className="mb-2 text-[10.5px] text-muted-foreground">{charted ? "Chart prepared - CNF" : "Chart not prepared - RAC 4"}</p>
            <button onClick={() => setCharted(true)} disabled={charted} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{charted ? "Up to date" : "Refresh status"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}
