"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CakeSliceIcon,
  Cancel01Icon,
  GlassesIcon,
  HammerIcon,
  Menu01Icon,
  PlugIcon,
  Store01Icon,
  ToolsIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 88 - Navigation. Neighborhood service shops: layoutId underline,  */
/* unique hamburger styles per shop at small widths, every link works.     */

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

const LINKS = ["Home", "Services", "Rates", "Contact"];

/* drawer styles: full | rail | drop | circle */
function Nav({
  brand,
  icon,
  links = LINKS,
  drawer,
  sections,
}: {
  brand: string;
  icon: any;
  links?: string[];
  drawer: "full" | "rail" | "drop" | "circle";
  sections: Record<string, string>;
}) {
  const [active, setActive] = useState(links[0]);
  const [open, setOpen] = useState(false);
  const pick = (l: string) => { setActive(l); setOpen(false); };
  return (
    <div className="flex w-full max-w-[300px] flex-col items-center gap-2">
      <div className="relative w-full rounded-xl border border-border bg-card text-card-foreground">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <HugeiconsIcon icon={icon} size={14} />
            {brand}
          </div>
          <div className="hidden gap-1 sm:flex">
            {links.map((l) => (
              <button key={l} onClick={() => pick(l)} className="relative px-2 py-1 text-[10px] font-medium">
                {active === l && (
                  <motion.span layoutId={brand + "-pill"} className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" transition={{ duration: 0.22, ease: EASE_OUT }} />
                )}
                <span className={active === l ? "text-foreground" : "text-muted-foreground"}>{l}</span>
              </button>
            ))}
          </div>
          <motion.button
            whileTap={{ scale: 0.9, rotate: drawer === "circle" ? 90 : 0 }}
            onClick={() => setOpen(!open)}
            className="rounded-md border border-border p-1 sm:hidden"
            aria-label="menu"
          >
            <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={13} />
          </motion.button>
        </div>
        <AnimatePresence>
          {open && (
            <>
              {drawer === "full" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-x-0 top-full z-10 -mt-px rounded-b-xl border border-t-0 border-border bg-card"
                >
                  {links.map((l, i) => (
                    <motion.button
                      key={l}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.18, ease: EASE_OUT }}
                      onClick={() => pick(l)}
                      className={`block w-full border-b border-border px-3 py-2 text-left text-[11px] last:border-0 ${active === l ? "font-semibold text-foreground" : "text-muted-foreground"}`}
                    >
                      {l}
                    </motion.button>
                  ))}
                </motion.div>
              )}
              {drawer === "rail" && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  exit={{ scaleY: 0 }}
                  style={{ transformOrigin: "top" }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="absolute inset-x-0 top-full z-10 -mt-px flex flex-wrap gap-1 rounded-b-xl border border-t-0 border-border bg-card p-2"
                >
                  {links.map((l) => (
                    <motion.button
                      key={l}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => pick(l)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${active === l ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    >
                      {l}
                    </motion.button>
                  ))}
                </motion.div>
              )}
              {drawer === "drop" && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  style={{ transformOrigin: "top right" }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="absolute right-2 top-full z-10 mt-1 w-28 rounded-lg border border-border bg-popover p-1 shadow-lg"
                >
                  {links.map((l) => (
                    <button
                      key={l}
                      onClick={() => pick(l)}
                      className={`block w-full rounded-md px-2 py-1 text-left text-[11px] ${active === l ? "bg-muted font-semibold" : "text-muted-foreground"}`}
                    >
                      {l}
                    </button>
                  ))}
                </motion.div>
              )}
              {drawer === "circle" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-x-0 top-full z-10 -mt-px rounded-b-xl border border-t-0 border-border bg-card p-3"
                >
                  <div className="flex justify-around">
                    {links.map((l, i) => (
                      <motion.button
                        key={l}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ delay: i * 0.05, type: "spring", damping: 18, stiffness: 400 }}
                        onClick={() => pick(l)}
                        className={`flex h-12 w-12 items-center justify-center rounded-full text-center text-[8px] font-semibold leading-tight ${active === l ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                      >
                        {l}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="w-full rounded-lg border border-border bg-muted/40 p-3 text-[11px] text-muted-foreground"
        >
          <span className="font-semibold text-foreground">{active}: </span>
          {sections[active]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function WelderShopNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Muniraju Welding" icon={ToolsIcon} drawer="full" sections={{
        Home: "Gate, grill and railing work since 1998.",
        Services: "MS gates, SS railings, shed frames.",
        Rates: "Grill ₹450/sqft, gate ₹520/sqft.",
        Contact: "Open 9 to 7, Sunday half day.",
      }} />
    </Stage>
  );
}
export function CarpenterShopNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Sharma Wood Works" icon={HammerIcon} drawer="rail" sections={{
        Home: "Custom furniture in teak and plywood.",
        Services: "Wardrobes, cots, kitchen cabinets.",
        Rates: "Wardrobe ₹1,150/sqft, cot from ₹18,000.",
        Contact: "Workshop visits by appointment.",
      }} />
    </Stage>
  );
}
export function ElectricianShopNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Volt Line Electricals" icon={PlugIcon} drawer="drop" sections={{
        Home: "House wiring and repair, licensed work.",
        Services: "New wiring, MCB upgrades, fan repair.",
        Rates: "Point wiring ₹550, visit charge ₹200.",
        Contact: "Emergency calls till 10 PM.",
      }} />
    </Stage>
  );
}
export function OpticianShopNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Clear View Opticals" icon={GlassesIcon} drawer="circle" sections={{
        Home: "Free eye test with every frame.",
        Services: "Frames, lenses, contact lens fitting.",
        Rates: "Frames from ₹499, blue-cut ₹1,200.",
        Contact: "Near bus stand, open all days.",
      }} />
    </Stage>
  );
}
export function SweetHouseNav() {
  return (
    <Stage hint="Staggered list hamburger for the sweet counter.">
      <Nav brand="Guru Sweets" icon={CakeSliceIcon} drawer="full" links={["Home", "Sweets", "Savouries", "Orders"]} sections={{
        Home: "Pure ghee sweets since 1975.",
        Sweets: "Mysore pak, kaju katli, badam burfi.",
        Savouries: "Kodubale, nippattu, mixture.",
        Orders: "Festival bulk orders need 2 days.",
      }} />
    </Stage>
  );
}
export function MechanicShopNav() {
  return (
    <Stage hint="Chip rail hamburger for the garage.">
      <Nav brand="Ravi Motors" icon={Wrench01Icon} drawer="rail" links={["Home", "Repairs", "Service", "Towing"]} sections={{
        Home: "Two and four wheeler garage.",
        Repairs: "Engine, clutch, brake and chain work.",
        Service: "General service ₹899, oil change extra.",
        Towing: "Breakdown towing within 10 km.",
      }} />
    </Stage>
  );
}
export function HardwareShopNav() {
  return (
    <Stage hint="Floating drop hamburger for the hardware store.">
      <Nav brand="Balaji Hardware" icon={Store01Icon} drawer="drop" links={["Home", "Paints", "Tools", "Delivery"]} sections={{
        Home: "Paint, plumbing and electrical stock.",
        Paints: "Emulsion ₹280/L, enamel ₹320/L.",
        Tools: "Spanners, drills, cutting wheels.",
        Delivery: "Free delivery above ₹2,000 in town.",
      }} />
    </Stage>
  );
}
export function MobileRepairNav() {
  return (
    <Stage hint="Spring circle hamburger for the phone repair kiosk.">
      <Nav brand="FixFone Kiosk" icon={ToolsIcon} drawer="circle" links={["Home", "Screen", "Battery", "Unlock"]} sections={{
        Home: "Phone repair while you wait.",
        Screen: "Display change from ₹1,499, 30 min.",
        Battery: "Battery change from ₹799 with bill.",
        Unlock: "Software unlock and data recovery.",
      }} />
    </Stage>
  );
}
