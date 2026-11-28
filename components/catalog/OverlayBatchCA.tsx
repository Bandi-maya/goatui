"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  FactoryIcon,
  LicenseIcon,
  MailOpenIcon,
  Motorbike01Icon,
  Stamp01Icon,
  TShirtIcon,
  WheatIcon,
} from "@hugeicons/core-free-icons";

/* Batch 78 - Overlays. Kowalski: sheets slide bottom-up, close top-down; */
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

/* 1. Money order: amount chips set the fee; booking confirms. */
export function MoneyOrderSheet() {
  const amounts: Record<string, number> = { "₹500": 50, "₹1,000": 100, "₹2,000": 200 };
  const [open, setOpen] = useState(false);
  const [amt, setAmt] = useState("₹500");
  const [booked, setBooked] = useState(false);
  const base = parseInt(amt.replace(/[₹,]/g, ""), 10);
  return (
    <Stage hint="Pick the amount and book the money order.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={MailOpenIcon} size={13} /> Money order
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Post office money order" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(amounts).map((a) => (
                <button key={a} onClick={() => { setAmt(a); setBooked(false); }} className={amt === a ? chipOn : chipOff}>{a}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">Fee ₹{amounts[amt]} - total ₹{(base + amounts[amt]).toLocaleString("en-IN")}</p>
            <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? `${amt} booked - receipt printed` : "Book money order"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Notary: doc chips set the stamp fee; stamps count up. */
export function NotaryStampModal() {
  const docs: Record<string, number> = { Affidavit: 50, Agreement: 100, "Rental deed": 200 };
  const [open, setOpen] = useState(false);
  const [doc, setDoc] = useState("Affidavit");
  const [stamps, setStamps] = useState(0);
  return (
    <Stage hint="Pick the document and stamp it.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Stamp01Icon} size={13} /> Notary
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Notary counter" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(docs).map((d) => (
                <button key={d} onClick={() => setDoc(d)} className={doc === d ? chipOn : chipOff}>{d}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{doc} - ₹{docs[doc]} stamp</p>
            <button onClick={() => setStamps((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Stamp 1 {doc}</button>
            {stamps > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{stamps} {doc} stamped - ₹{(stamps * docs[doc]).toLocaleString("en-IN")}</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Rickshaw fare: distance chips set the fare; ride confirms. */
export function RickshawFareSheet() {
  const kms: Record<string, number> = { "2 km": 40, "5 km": 85, "10 km": 150 };
  const [open, setOpen] = useState(false);
  const [km, setKm] = useState("2 km");
  const [riding, setRiding] = useState(false);
  return (
    <Stage hint="Pick the distance and confirm the ride.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Motorbike01Icon} size={13} /> Rickshaw fare
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Auto rickshaw fare" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(kms).map((k) => (
                <button key={k} onClick={() => { setKm(k); setRiding(false); }} className={km === k ? chipOn : chipOff}>{k}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{km} - meter fare ₹{kms[km]}</p>
            <button onClick={() => setRiding(true)} disabled={riding} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{riding ? `Ride on - pay ₹${kms[km]} at drop` : "Confirm ride"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Power loom: fabric chips set the wage; pieces weave on. */
export function PowerLoomSheet() {
  const fabrics: Record<string, number> = { Sari: 120, Chadar: 60, Towel: 25 };
  const [open, setOpen] = useState(false);
  const [fabric, setFabric] = useState("Sari");
  const [pieces, setPieces] = useState(0);
  return (
    <Stage hint="Pick the fabric and run the loom.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={FactoryIcon} size={13} /> Power loom
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Power loom shed" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(fabrics).map((f) => (
                <button key={f} onClick={() => setFabric(f)} className={fabric === f ? chipOn : chipOff}>{f}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{fabric} - weaver wage ₹{fabrics[fabric]}/piece</p>
            <button onClick={() => setPieces((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Weave 1 {fabric}</button>
            {pieces > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{pieces} {fabric} woven - wage ₹{(pieces * fabrics[fabric]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Flour mill: grain chips set the charge; kilos grind on. */
export function FlourMillSheet() {
  const grains: Record<string, number> = { Wheat: 4, Ragi: 5, Jowar: 5 };
  const [open, setOpen] = useState(false);
  const [grain, setGrain] = useState("Wheat");
  const [kg, setKg] = useState(0);
  return (
    <Stage hint="Pick the grain and pour the kilos.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={WheatIcon} size={13} /> Flour mill
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Flour mill" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(grains).map((g) => (
                <button key={g} onClick={() => setGrain(g)} className={grain === g ? chipOn : chipOff}>{g}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{grain} - grinding ₹{grains[grain]}/kg</p>
            <button onClick={() => setKg((k) => k + 5)} className={`${smallBtn} w-full justify-center`}>Grind 5 kg of {grain}</button>
            {kg > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{kg} kg {grain} - ₹{(kg * grains[grain]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Library fine: days chips set the fine; payment clears it. */
export function LibraryFineSheet() {
  const days: Record<string, number> = { "3 days late": 6, "1 week late": 14, "1 month late": 60 };
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState("3 days late");
  const [paid, setPaid] = useState(false);
  return (
    <Stage hint="Pick the delay and clear the fine.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Book02Icon} size={13} /> Library fine
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Library fine" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(days).map((d) => (
                <button key={d} onClick={() => { setDay(d); setPaid(false); }} className={day === d ? chipOn : chipOff}>{d}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{day} - fine ₹{days[day]}</p>
            <button onClick={() => setPaid(true)} disabled={paid} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{paid ? `₹${days[day]} paid - card active again` : `Pay ₹${days[day]} fine`}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Driving license: service chips set the fee; application files. */
export function DrivingLicenseModal() {
  const services: Record<string, number> = { "New license": 700, Renewal: 500, Duplicate: 300 };
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState("New license");
  const [filed, setFiled] = useState(false);
  return (
    <Stage hint="Pick the service and file at the RTO.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={LicenseIcon} size={13} /> Driving license
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="RTO license desk" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(services).map((s) => (
                <button key={s} onClick={() => { setSvc(s); setFiled(false); }} className={svc === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{svc} - fee ₹{services[svc]}</p>
            <button onClick={() => setFiled(true)} disabled={filed} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{filed ? `${svc} filed - slot by SMS` : "File application"}</button>
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Dhobi: cloth chips set the rate; pieces go to the wash. */
export function DhobiSheet() {
  const cloths: Record<string, number> = { Shirt: 10, Bedsheet: 25, Blanket: 60 };
  const [open, setOpen] = useState(false);
  const [cloth, setCloth] = useState("Shirt");
  const [pieces, setPieces] = useState(0);
  return (
    <Stage hint="Pick the cloth and send it to the wash.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={TShirtIcon} size={13} /> Dhobi
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Dhobi ghat" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(cloths).map((c) => (
                <button key={c} onClick={() => setCloth(c)} className={cloth === c ? chipOn : chipOff}>{c}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{cloth} - wash + iron ₹{cloths[cloth]}/piece</p>
            <button onClick={() => setPieces((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Wash 1 {cloth}</button>
            {pieces > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{pieces} {cloth} in wash - ₹{(pieces * cloths[cloth]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
