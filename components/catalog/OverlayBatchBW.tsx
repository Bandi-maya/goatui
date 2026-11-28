"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CctvIcon,
  Certificate01Icon,
  DropletsIcon,
  FenceIcon,
  IdCardIcon,
  MushroomIcon,
  PackageIcon,
  Recycle01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 74 - Overlays. Kowalski: sheets slide bottom-up, close top-down; */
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

/* 1. Drip kit: acre chips set the subsidy quote. */
export function DripKitSheet() {
  const acres: Record<string, string> = { "1 acre": "₹32,000 after subsidy", "2 acre": "₹58,000 after subsidy", "5 acre": "₹1.4L after subsidy" };
  const [open, setOpen] = useState(false);
  const [acre, setAcre] = useState("1 acre");
  const [applied, setApplied] = useState(false);
  return (
    <Stage hint="Pick the acres and apply for the drip kit.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={DropletsIcon} size={13} /> Drip kit
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Drip subsidy kit" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(acres).map((a) => (
                <button key={a} onClick={() => { setAcre(a); setApplied(false); }} className={acre === a ? chipOn : chipOff}>{a}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{acres[acre]}</p>
            <button onClick={() => setApplied(true)} disabled={applied} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{applied ? `${acre} kit approved - fitting next week` : "Apply for kit"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Bee boxes: box chips; colonies add up. */
export function BeeBoxSheet() {
  const boxes: Record<string, number> = { "Starter box": 1800, "Full colony": 3200, "Honey super": 900 };
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState("Starter box");
  const [qty, setQty] = useState(0);
  return (
    <Stage hint="Pick the box and start the apiary.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={PackageIcon} size={13} /> Bee boxes
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Bee keeping" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(boxes).map((b) => (
                <button key={b} onClick={() => setBox(b)} className={box === b ? chipOn : chipOff}>{b} ₹{boxes[b].toLocaleString("en-IN")}</button>
              ))}
            </div>
            <button onClick={() => setQty((q) => q + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 {box.toLowerCase()}</button>
            {qty > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{qty} {box.toLowerCase()}{qty === 1 ? "" : "es"} - ₹{(qty * boxes[box]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Mushroom kit: spawn chips; bags total the crop. */
export function MushroomKitSheet() {
  const spawns: Record<string, number> = { "Oyster spawn": 120, "Button spawn": 180, "Milky spawn": 150 };
  const [open, setOpen] = useState(false);
  const [spawn, setSpawn] = useState("Oyster spawn");
  const [bags, setBags] = useState(0);
  return (
    <Stage hint="Pick the spawn and fill the bags.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={MushroomIcon} size={13} /> Mushroom kit
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Mushroom unit" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(spawns).map((s) => (
                <button key={s} onClick={() => setSpawn(s)} className={spawn === s ? chipOn : chipOff}>{s} ₹{spawns[s]}/bag</button>
              ))}
            </div>
            <button onClick={() => setBags((b) => b + 2)} className={`${smallBtn} w-full justify-center`}>Fill 2 bags of {spawn.toLowerCase()}</button>
            {bags > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{bags} bags - ₹{(bags * spawns[spawn]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Fencing quote: wire chips set the per-acre rate. */
export function FencingQuoteSheet() {
  const wires: Record<string, string> = { "Barbed wire": "₹28,000/acre, 5 lines", "Chain link": "₹55,000/acre, 5 ft", "Solar fence": "₹40,000/acre with unit" };
  const [open, setOpen] = useState(false);
  const [wire, setWire] = useState("Barbed wire");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Pick the wire and book the fencing team.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={FenceIcon} size={13} /> Fencing quote
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Farm fencing" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(wires).map((w) => (
                <button key={w} onClick={() => { setWire(w); setBooked(false); }} className={wire === w ? chipOn : chipOff}>{w}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{wires[wire]}</p>
            <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? `${wire} team comes Tuesday` : "Book the team"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. PAN card: type chips; applying prints the ack number. */
export function PanCardSheet() {
  const types = ["New PAN", "Correction", "Reprint"];
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("New PAN");
  const [ack, setAck] = useState<string | null>(null);
  return (
    <Stage hint="Pick the application type and apply.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={IdCardIcon} size={13} /> PAN card
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="PAN seva" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {types.map((t) => (
                <button key={t} onClick={() => setType(t)} className={type === t ? chipOn : chipOff}>{t}</button>
              ))}
            </div>
            <button onClick={() => setAck(`ACK-${8800 + types.indexOf(type)}`)} className={`${smallBtn} w-full justify-center`}>Apply - ₹107</button>
            {ack && <p className="pt-1 text-center text-[9.5px] text-primary">{ack} - {type} in 15 days</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Birth certificate: copy chips; applying prints the receipt. */
export function BirthCertSheet() {
  const copies = ["1 copy", "2 copies", "5 copies"];
  const [open, setOpen] = useState(false);
  const [copy, setCopy] = useState("1 copy");
  const [rcpt, setRcpt] = useState<string | null>(null);
  return (
    <Stage hint="Pick the copies and apply at the office.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Certificate01Icon} size={13} /> Birth certificate
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="Birth records" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {copies.map((c) => (
                <button key={c} onClick={() => setCopy(c)} className={copy === c ? chipOn : chipOff}>{c}</button>
              ))}
            </div>
            <button onClick={() => setRcpt(`RCP-${5400 + copies.indexOf(copy)}`)} className={`${smallBtn} w-full justify-center`}>Apply - ₹25 each</button>
            {rcpt && <p className="pt-1 text-center text-[9.5px] text-primary">{rcpt} - {copy} ready in 7 days</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Compost bin: size chips set the kit price. */
export function CompostBinSheet() {
  const sizes: Record<string, string> = { "2-bin kit": "₹650, flat balcony", "3-bin kit": "₹900, big family", "Drum composter": "₹1,400, terrace" };
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("2-bin kit");
  const [ordered, setOrdered] = useState(false);
  return (
    <Stage hint="Pick the bin and start composting.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Recycle01Icon} size={13} /> Compost bin
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Home compost" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(sizes).map((s) => (
                <button key={s} onClick={() => { setSize(s); setOrdered(false); }} className={size === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{sizes[size]}</p>
            <button onClick={() => setOrdered(true)} disabled={ordered} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{ordered ? `${size} ships with coco peat` : "Order the kit"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. CCTV install: camera chips set the package. */
export function CctvInstallSheet() {
  const packs: Record<string, string> = { "2 cameras": "₹9,500 with DVR", "4 cameras": "₹15,000 with DVR", "8 cameras": "₹26,000, shop pack" };
  const [open, setOpen] = useState(false);
  const [pack, setPack] = useState("4 cameras");
  const [fixed, setFixed] = useState(false);
  return (
    <Stage hint="Pick the camera pack and fix the install.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={CctvIcon} size={13} /> CCTV install
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Secure vision CCTV" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(packs).map((p) => (
                <button key={p} onClick={() => { setPack(p); setFixed(false); }} className={pack === p ? chipOn : chipOff}>{p}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{packs[pack]}</p>
            <button onClick={() => setFixed(true)} disabled={fixed} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{fixed ? `${pack} install on Saturday` : "Fix the install"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
