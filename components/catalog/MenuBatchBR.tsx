"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  FerrisWheelIcon,
  FlowerIcon,
  JarIcon,
  Key01Icon,
  Leaf01Icon,
  Recycle01Icon,
  SnowIcon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";

/* Batch 69 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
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

/* 1. Paan shop: variety menu sets the rate; making adds to the count. */
export function PaanShopMenu() {
  const kinds: Record<string, number> = { "Sada paan": 15, "Meetha paan": 25, "Calcutta paan": 35 };
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState("Meetha paan");
  const [made, setMade] = useState(0);
  return (
    <Stage hint="Pick the paan and the bhaiya makes it fresh.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Leaf01Icon} size={13} className="text-muted-foreground" /> Paan shop
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{kind}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(kinds).map((k) => (
                  <button key={k} onClick={() => { setKind(k); setOpen(false); }} className={menuItem}>{k} - ₹{kinds[k]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setMade((m) => m + 1)} className={`${smallBtn} w-full justify-center`}>Make 1 {kind.toLowerCase()}</button>
        {made > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{made} {kind.toLowerCase()} - ₹{made * kinds[kind]}</p>}
      </div>
    </Stage>
  );
}

/* 2. Ice gola: flavour menu sets the syrup; orders pile up. */
export function IceGolaMenu() {
  const flavours: Record<string, number> = { Kala: 20, Rose: 20, Khus: 25, Mango: 30 };
  const [open, setOpen] = useState(false);
  const [fl, setFl] = useState("Rose");
  const [count, setCount] = useState(0);
  return (
    <Stage hint="Choose the syrup and count the golas.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SnowIcon} size={13} className="text-muted-foreground" /> Ice gola cart
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{fl} gola</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(flavours).map((f) => (
                  <button key={f} onClick={() => { setFl(f); setOpen(false); }} className={menuItem}>{f} gola - ₹{flavours[f]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setCount((c) => c + 1)} className={`${smallBtn} w-full justify-center`}>Order 1 {fl.toLowerCase()} gola</button>
        {count > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{count} {fl.toLowerCase()} gola{count === 1 ? "" : "s"} - ₹{count * flavours[fl]}</p>}
      </div>
    </Stage>
  );
}

/* 3. Home pickles: jar menu sets the rate; orders add up. */
export function PicklesMenu() {
  const jars: Record<string, number> = { "Mango avakaya": 220, "Lemon": 180, "Chilli": 200, "Mixed veg": 240 };
  const [open, setOpen] = useState(false);
  const [jar, setJar] = useState("Mango avakaya");
  const [qty, setQty] = useState(0);
  return (
    <Stage hint="Pick a jar, half-kilo each, and order.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={JarIcon} size={13} className="text-muted-foreground" /> Amma pickles
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{jar}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(jars).map((j) => (
                  <button key={j} onClick={() => { setJar(j); setOpen(false); }} className={menuItem}>{j} - ₹{jars[j]}/500g</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setQty((q) => q + 1)} className={`${smallBtn} w-full justify-center`}>Add 1 jar of {jar.toLowerCase()}</button>
        {qty > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{qty} jar{qty === 1 ? "" : "s"} - ₹{(qty * jars[jar]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Priest booking: puja menu sets the dakshina; booking fixes it. */
export function PriestBookingMenu() {
  const pujas: Record<string, string> = { "Satyanarayana puja": "₹1,500 dakshina", "Gruhapravesha": "₹5,000 with samagri", "Namakarana": "₹1,100 dakshina" };
  const [open, setOpen] = useState(false);
  const [puja, setPuja] = useState("Satyanarayana puja");
  const [booked, setBooked] = useState(false);
  return (
    <Stage hint="Pick the puja and book the purohit.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FlowerIcon} size={13} className="text-muted-foreground" /> Purohit booking
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{puja}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(pujas).map((p) => (
                  <button key={p} onClick={() => { setPuja(p); setBooked(false); setOpen(false); }} className={menuItem}>{p}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{pujas[puja]}</p>
        <button onClick={() => setBooked(true)} disabled={booked} className={`${smallBtn} w-full justify-center disabled:opacity-40`}>{booked ? `${puja} fixed - next Amavasya` : "Book the purohit"}</button>
      </div>
    </Stage>
  );
}

/* 5. Mehendi artist: design menu sets the rate per hand. */
export function MehendiMenu() {
  const designs: Record<string, number> = { "Simple bel": 150, "Arabic trail": 300, "Bridal full": 1200 };
  const [open, setOpen] = useState(false);
  const [design, setDesign] = useState("Arabic trail");
  const [hands, setHands] = useState(0);
  return (
    <Stage hint="Pick a design and count the hands.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={SparklesIcon} size={13} className="text-muted-foreground" /> Mehendi artist
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{design}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(designs).map((d) => (
                  <button key={d} onClick={() => { setDesign(d); setOpen(false); }} className={menuItem}>{d} - ₹{designs[d]}/hand</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setHands((h) => (h >= 2 ? h : h + 1))} className={`${smallBtn} w-full justify-center`}>Add a hand ({hands}/2)</button>
        {hands > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{hands} hand{hands === 1 ? "" : "s"} {design.toLowerCase()} - ₹{(hands * designs[design]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. Scrap dealer: material menu sets the kilo rate; weighing totals. */
export function ScrapDealerMenu() {
  const mats: Record<string, number> = { "Newspaper": 14, "Iron": 32, "Copper": 480, "Plastic": 9 };
  const [open, setOpen] = useState(false);
  const [mat, setMat] = useState("Newspaper");
  const [kg, setKg] = useState(0);
  return (
    <Stage hint="Pick the material and weigh it out.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Recycle01Icon} size={13} className="text-muted-foreground" /> Scrap dealer
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{mat}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(mats).map((m) => (
                  <button key={m} onClick={() => { setMat(m); setOpen(false); }} className={menuItem}>{m} - ₹{mats[m]}/kg</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setKg((k) => k + 2)} className={`${smallBtn} w-full justify-center`}>Weigh 2 kg {mat.toLowerCase()}</button>
        {kg > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{kg} kg {mat.toLowerCase()} - ₹{(kg * mats[mat]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Key maker: lock menu sets the price; cutting counts the keys. */
export function KeyMakerMenu() {
  const locks: Record<string, number> = { "House key": 60, "Bike key": 120, "Godrej key": 150 };
  const [open, setOpen] = useState(false);
  const [lock, setLock] = useState("House key");
  const [keys, setKeys] = useState(0);
  return (
    <Stage hint="Pick the key type and cut duplicates.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Key01Icon} size={13} className="text-muted-foreground" /> Key maker
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{lock}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(locks).map((l) => (
                  <button key={l} onClick={() => { setLock(l); setOpen(false); }} className={menuItem}>{l} - ₹{locks[l]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setKeys((k) => k + 1)} className={`${smallBtn} w-full justify-center`}>Cut 1 {lock.toLowerCase()}</button>
        {keys > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{keys} {lock.toLowerCase()}{keys === 1 ? "" : "s"} - ₹{keys * locks[lock]}</p>}
      </div>
    </Stage>
  );
}

/* 8. Circus show: showtime menu sets the gate; tickets total up. */
export function CircusShowMenu() {
  const shows: Record<string, string> = { "4 PM matinee": "gate opens 3:30", "7 PM show": "gate opens 6:30", "9:30 PM night": "gate opens 9" };
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState("7 PM show");
  const [tix, setTix] = useState(0);
  return (
    <Stage hint="Pick the showtime and buy the tickets.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={FerrisWheelIcon} size={13} className="text-muted-foreground" /> Circus tent
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{show}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(shows).map((s) => (
                  <button key={s} onClick={() => { setShow(s); setOpen(false); }} className={menuItem}>{s}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="mb-2 rounded-lg bg-muted/40 px-2 py-1.5 text-center text-[10.5px] text-foreground">{shows[show]}</p>
        <button onClick={() => setTix((t) => t + 1)} className={`${smallBtn} w-full justify-center`}>Buy 1 ticket (₹100)</button>
        {tix > 0 && <p className="pt-1.5 text-center text-[10px] font-bold text-primary">{tix} ticket{tix === 1 ? "" : "s"} for {show} - ₹{tix * 100}</p>}
      </div>
    </Stage>
  );
}
