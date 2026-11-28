"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BucketIcon,
  HealthIcon,
  Leaf02Icon,
  PaintBucketIcon,
  ShovelIcon,
  SmartPhone01Icon,
  ToolsIcon,
  WindIcon,
} from "@hugeicons/core-free-icons";

/* Batch 70 - Overlays. Kowalski: sheets slide bottom-up, close top-down; */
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

/* 1. Painter quote: room chips set the area; the quote follows. */
export function PainterQuoteSheet() {
  const rooms: Record<string, string> = { "1 BHK": "₹12,000 with putty", "2 BHK": "₹19,000 with putty", "Single room": "₹4,500 one coat" };
  const [open, setOpen] = useState(false);
  const [room, setRoom] = useState("1 BHK");
  const [fixed, setFixed] = useState(false);
  return (
    <Stage hint="Pick the rooms and fix the painting quote.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={PaintBucketIcon} size={13} /> Painter quote
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Rafiq painters" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(rooms).map((r) => (
                <button key={r} onClick={() => { setRoom(r); setFixed(false); }} className={room === r ? chipOn : chipOff}>{r}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{rooms[room]}</p>
            <button onClick={() => setFixed(true)} disabled={fixed} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{fixed ? `${room} fixed - work starts Monday` : "Fix this quote"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Borewell: depth chips set the drilling cost. */
export function BorewellSheet() {
  const depths: Record<string, number> = { "150 ft": 42000, "250 ft": 65000, "350 ft": 88000 };
  const [open, setOpen] = useState(false);
  const [depth, setDepth] = useState("250 ft");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Pick the depth and book the rig.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={ShovelIcon} size={13} /> Borewell rig
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Gangadhara borewells" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(depths).map((d) => (
                <button key={d} onClick={() => { setDepth(d); setBooked(false); }} className={depth === d ? chipOn : chipOff}>{d}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{depth} - ₹{depths[depth].toLocaleString("en-IN")} with casing</p>
            <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? `Rig booked for ${depth} - Sunday` : "Book the rig"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Vaccine camp: dose chips; registering prints a token. */
export function VaccineCampSheet() {
  const doses = ["Dose 1", "Dose 2", "Booster"];
  const [open, setOpen] = useState(false);
  const [dose, setDose] = useState("Dose 1");
  const [token, setToken] = useState<string | null>(null);
  return (
    <Stage hint="Pick the dose and take a token.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={HealthIcon} size={13} /> Vaccine camp
      </button>
      <AnimatePresence>
        {open && (
          <Modal title="PHC camp - Sat" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {doses.map((d) => (
                <button key={d} onClick={() => setDose(d)} className={dose === d ? chipOn : chipOff}>{d}</button>
              ))}
            </div>
            <button onClick={() => setToken(`TOK-${3100 + doses.indexOf(dose)}`)} className={`${smallBtn} w-full justify-center`}>Register for {dose.toLowerCase()}</button>
            {token && <p className="pt-1 text-center text-[9.5px] text-primary">{token} - {dose} at 10 AM</p>}
          </Modal>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. SIM port: network chips; porting shows the UPC. */
export function SimPortSheet() {
  const nets = ["Jio", "Airtel", "BSNL"];
  const [open, setOpen] = useState(false);
  const [net, setNet] = useState("Jio");
  const [upc, setUpc] = useState<string | null>(null);
  return (
    <Stage hint="Pick the new network and get the port code.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={SmartPhone01Icon} size={13} /> Port my SIM
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Mobile port" onClose={() => setOpen(false)}>
            <div className="mb-2 flex gap-1">
              {nets.map((n) => (
                <button key={n} onClick={() => setNet(n)} className={net === n ? chipOn : chipOff}>{n}</button>
              ))}
            </div>
            <button onClick={() => setUpc(`UPC-${net.slice(0, 2).toUpperCase()}${4200 + nets.indexOf(net)}`)} className={`${smallBtn} w-full justify-center`}>Generate port code</button>
            {upc && <p className="pt-1 text-center text-[9.5px] text-primary">{upc} - porting to {net} in 3 days</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Banana leaf: occasion chips; leaves count up per 100. */
export function BananaLeafSheet() {
  const occasions: Record<string, number> = { "Wedding lunch": 3, "Upanayana": 2, "Housewarming": 1 };
  const [open, setOpen] = useState(false);
  const [occ, setOcc] = useState("Wedding lunch");
  const [extra, setExtra] = useState(0);
  const hundreds = occasions[occ] + extra;
  return (
    <Stage hint="Pick the occasion and add leaf bundles.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Leaf02Icon} size={13} /> Banana leaves
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Leaf supplier" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(occasions).map((o) => (
                <button key={o} onClick={() => { setOcc(o); setExtra(0); }} className={occ === o ? chipOn : chipOff}>{o}</button>
              ))}
            </div>
            <button onClick={() => setExtra((e) => e + 1)} className={`${smallBtn} w-full justify-center`}>Add 100 more leaves</button>
            <p className="pt-1 text-center text-[9.5px] text-primary">{hundreds * 100} leaves for {occ.toLowerCase()} - ₹{(hundreds * 180).toLocaleString("en-IN")}</p>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Pottery: pot chips set the rate; the kiln order totals. */
export function PotterySheet() {
  const pots: Record<string, number> = { "Water pot": 120, "Curd pot": 90, "Flower pot": 60 };
  const [open, setOpen] = useState(false);
  const [pot, setPot] = useState("Water pot");
  const [qty, setQty] = useState(0);
  return (
    <Stage hint="Pick the pot and count the order.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={BucketIcon} size={13} /> Pottery order
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Kumbara pottery" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(pots).map((p) => (
                <button key={p} onClick={() => setPot(p)} className={pot === p ? chipOn : chipOff}>{p} ₹{pots[p]}</button>
              ))}
            </div>
            <button onClick={() => setQty((q) => q + 2)} className={`${smallBtn} w-full justify-center`}>Add 2 {pot.toLowerCase()}s</button>
            {qty > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{qty} {pot.toLowerCase()}s - ₹{(qty * pots[pot]).toLocaleString("en-IN")}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Knife sharpening: item chips set the count price. */
export function KnifeSharpenSheet() {
  const items: Record<string, number> = { "Kitchen knife": 30, "Scissors": 25, "Sickle": 40 };
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState("Kitchen knife");
  const [n, setN] = useState(0);
  return (
    <Stage hint="Pick the item and hand them over.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={ToolsIcon} size={13} /> Sharpening cart
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Sharpening cart" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(items).map((i) => (
                <button key={i} onClick={() => setItem(i)} className={item === i ? chipOn : chipOff}>{i} ₹{items[i]}</button>
              ))}
            </div>
            <button onClick={() => setN((v) => v + 1)} className={`${smallBtn} w-full justify-center`}>Give 1 {item.toLowerCase()}</button>
            {n > 0 && <p className="pt-1 text-center text-[9.5px] text-primary">{n} {item.toLowerCase()}{n === 1 ? "" : "s"} sharpened - ₹{n * items[item]}</p>}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Cooler rent: size chips set the monthly rent. */
export function CoolerRentSheet() {
  const sizes: Record<string, string> = { "Small room": "₹900/mo, 20L", "Hall cooler": "₹1,600/mo, 55L", "Desert cooler": "₹2,200/mo, 80L" };
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("Hall cooler");
  const [rented, setRented] = useState(false);
  return (
    <Stage hint="Pick the cooler size and rent it for summer.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={WindIcon} size={13} /> Cooler rent
      </button>
      <AnimatePresence>
        {open && (
          <Sheet title="Summer cooler rent" onClose={() => setOpen(false)}>
            <div className="mb-2 flex flex-wrap gap-1">
              {Object.keys(sizes).map((s) => (
                <button key={s} onClick={() => { setSize(s); setRented(false); }} className={size === s ? chipOn : chipOff}>{s}</button>
              ))}
            </div>
            <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{sizes[size]}</p>
            <button onClick={() => setRented(true)} disabled={rented} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{rented ? `${size} delivered tomorrow` : "Rent this cooler"}</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
