"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BananaIcon,
  CookieIcon,
  CornIcon,
  DropletIcon,
  PackageIcon,
  PopcornIcon,
  UtensilsIcon,
} from "@hugeicons/core-free-icons";

/* Batch 85 - Menus. Kowalski: origin-at-trigger popovers, ease-out,      */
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

/* 1. Chaat: plate menu sets the price; plates served. */
export function ChaatMenu() {
  const plates: Record<string, number> = { "Pani puri": 30, "Masala puri": 35, "Bhel puri": 25 };
  const [open, setOpen] = useState(false);
  const [plate, setPlate] = useState("Pani puri");
  const [served, setServed] = useState(0);
  return (
    <Stage hint="Pick the chaat and serve the plate.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UtensilsIcon} size={13} className="text-muted-foreground" /> Chaat corner
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{plate}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(plates).map((p) => (
                  <button key={p} onClick={() => { setPlate(p); setOpen(false); }} className={menuItem}>{p} - ₹{plates[p]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setServed((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Serve 1 {plate}</button>
        {served > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{served} {plate} served - ₹{(served * plates[plate]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. Idli vada: breakfast menu sets the price; plates out. */
export function IdliVadaMenu() {
  const items: Record<string, number> = { "Idli (2 pc)": 20, "Vada (1 pc)": 15, "Masala dosa": 40 };
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState("Idli (2 pc)");
  const [served, setServed] = useState(0);
  return (
    <Stage hint="Pick the tiffin and pass the plate.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UtensilsIcon} size={13} className="text-muted-foreground" /> Idli vada stand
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
        <button onClick={() => setServed((s) => s + 1)} className={`${smallBtn} w-full justify-center`}>Pass 1 plate of {item}</button>
        {served > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{served} plate{served === 1 ? "" : "s"} {item} - ₹{(served * items[item]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 3. Popcorn cart: flavour menu sets the price; tubs filled. */
export function PopcornCartMenu() {
  const flavours: Record<string, number> = { Salt: 30, Butter: 40, Cheese: 50 };
  const [open, setOpen] = useState(false);
  const [flavour, setFlavour] = useState("Butter");
  const [tubs, setTubs] = useState(0);
  return (
    <Stage hint="Pick the flavour and fill the tub.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PopcornIcon} size={13} className="text-muted-foreground" /> Popcorn cart
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{flavour}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(flavours).map((f) => (
                  <button key={f} onClick={() => { setFlavour(f); setOpen(false); }} className={menuItem}>{f} - ₹{flavours[f]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setTubs((t) => t + 1)} className={`${smallBtn} w-full justify-center`}>Fill 1 {flavour} tub</button>
        {tubs > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{tubs} {flavour} tub{tubs === 1 ? "" : "s"} - ₹{(tubs * flavours[flavour]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 4. Roast corn: style menu sets the price; cobs roast. */
export function RoastCornMenu() {
  const styles: Record<string, number> = { "Plain salt": 25, "Masala rub": 30, "Butter brush": 35 };
  const [open, setOpen] = useState(false);
  const [style, setStyle] = useState("Masala rub");
  const [cobs, setCobs] = useState(0);
  return (
    <Stage hint="Pick the style and roast the cob.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CornIcon} size={13} className="text-muted-foreground" /> Roast corn
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{style}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(styles).map((s) => (
                  <button key={s} onClick={() => { setStyle(s); setOpen(false); }} className={menuItem}>{s} - ₹{styles[s]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setCobs((c) => c + 1)} className={`${smallBtn} w-full justify-center`}>Roast 1 cob - {style}</button>
        {cobs > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{cobs} cob{cobs === 1 ? "" : "s"} {style} - ₹{(cobs * styles[style]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 5. Butter milk: glass menu sets the price; glasses poured. */
export function ButterMilkMenu() {
  const glasses: Record<string, number> = { "Plain majjige": 15, "Masala majjige": 20, "Sweet lassi": 30 };
  const [open, setOpen] = useState(false);
  const [glass, setGlass] = useState("Masala majjige");
  const [poured, setPoured] = useState(0);
  return (
    <Stage hint="Pick the glass and pour it cold.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Butter milk
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{glass}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(glasses).map((g) => (
                  <button key={g} onClick={() => { setGlass(g); setOpen(false); }} className={menuItem}>{g} - ₹{glasses[g]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setPoured((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Pour 1 {glass}</button>
        {poured > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{poured} {glass} poured - ₹{(poured * glasses[glass]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 6. Banana chips: flavour menu sets the price; packets sealed. */
export function BananaChipsMenu() {
  const flavours: Record<string, number> = { "Salt chips": 40, "Pepper chips": 45, "Jaggery chips": 50 };
  const [open, setOpen] = useState(false);
  const [flavour, setFlavour] = useState("Salt chips");
  const [packets, setPackets] = useState(0);
  return (
    <Stage hint="Pick the flavour and seal the packet.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BananaIcon} size={13} className="text-muted-foreground" /> Banana chips
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{flavour}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(flavours).map((f) => (
                  <button key={f} onClick={() => { setFlavour(f); setOpen(false); }} className={menuItem}>{f} - ₹{flavours[f]}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setPackets((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Seal 1 packet of {flavour}</button>
        {packets > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{packets} packet{packets === 1 ? "" : "s"} {flavour} - ₹{(packets * flavours[flavour]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 7. Mixture: kind menu sets the price; packets weighed. */
export function MixtureMenu() {
  const kinds: Record<string, number> = { "Kara boondi": 60, "Bombay mixture": 70, "Avalakki chivda": 50 };
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState("Bombay mixture");
  const [packets, setPackets] = useState(0);
  return (
    <Stage hint="Pick the mixture and weigh the packet.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CookieIcon} size={13} className="text-muted-foreground" /> Mixture shop
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{kind}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(kinds).map((k) => (
                  <button key={k} onClick={() => { setKind(k); setOpen(false); }} className={menuItem}>{k} - ₹{kinds[k]}/pkt</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setPackets((p) => p + 1)} className={`${smallBtn} w-full justify-center`}>Weigh 1 pkt of {kind}</button>
        {packets > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{packets} pkt {kind} - ₹{(packets * kinds[kind]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 8. Churumuri: kind menu sets the price; cones rolled. */
export function ChurumuriMenu() {
  const kinds: Record<string, number> = { "Churumuri": 20, "Nippat masala": 25, "Girmit": 25 };
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState("Churumuri");
  const [cones, setCones] = useState(0);
  return (
    <Stage hint="Pick the kind and roll the cone.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Churumuri cart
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
        <button onClick={() => setCones((c) => c + 1)} className={`${smallBtn} w-full justify-center`}>Roll 1 cone of {kind}</button>
        {cones > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{cones} cone{cones === 1 ? "" : "s"} {kind} - ₹{(cones * kinds[kind]).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}
