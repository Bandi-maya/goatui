"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BicycleIcon,
  BookOpen01Icon,
  Cancel01Icon,
  FishIcon,
  GemIcon,
  Luggage01Icon,
  Menu01Icon,
  MonitorIcon,
  SparklesIcon,
  TShirtIcon,
} from "@hugeicons/core-free-icons";

/* Batch 92 - Navigation. Retail shops: layoutId underline, unique           */
/* hamburger styles per shop at small widths, every link works.              */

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

const LINKS = ["Home", "Stock", "Offers", "Contact"];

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

export function BookShopNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Vasavi Book House" icon={BookOpen01Icon} drawer="full" sections={{
        Home: "School and college books since 1982.",
        Stock: "Textbooks, guides, novels and exam prep.",
        Offers: "10% off on NCERT sets this week.",
        Contact: "Open 10 to 9, near the bus stand.",
      }} />
    </Stage>
  );
}
export function ElectronicsMartNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Sunil Electronics" icon={MonitorIcon} drawer="rail" sections={{
        Home: "TVs, fridges and small appliances.",
        Stock: "Samsung, LG and local brands on EMI.",
        Offers: "Exchange bonus ₹2,000 on old TVs.",
        Contact: "Free installation within town.",
      }} />
    </Stage>
  );
}
export function CycleShowroomNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Pedal Point" icon={BicycleIcon} drawer="drop" sections={{
        Home: "Cycles for kids, commuters and riders.",
        Stock: "Hero, Atlas and geared imports.",
        Offers: "Free bell and lock with every cycle.",
        Contact: "Free first service after 1 month.",
      }} />
    </Stage>
  );
}
export function KhadiStoreNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Khadi Bhandar" icon={TShirtIcon} drawer="circle" sections={{
        Home: "Handspun khadi and village industry goods.",
        Stock: "Kurtas, dhotis, bedsheets and honey.",
        Offers: "Rebate sale till month end.",
        Contact: "Gandhi chowk, open all days.",
      }} />
    </Stage>
  );
}
export function FancyStoreNav() {
  return (
    <Stage hint="Staggered list hamburger for the fancy store.">
      <Nav brand="Lucky Fancy Store" icon={GemIcon} drawer="full" links={["Home", "Bangles", "Hair", "Return gifts"]} sections={{
        Home: "Fancy items, cosmetics and accessories.",
        Bangles: "Glass and metal bangles from ₹30.",
        Hair: "Clips, bands and extensions.",
        "Return gifts": "Birthday return gifts from ₹15.",
      }} />
    </Stage>
  );
}
export function PetShopNav() {
  return (
    <Stage hint="Chip rail hamburger for the pet shop.">
      <Nav brand="Happy Paws" icon={FishIcon} drawer="rail" links={["Home", "Pets", "Feed", "Boarding"]} sections={{
        Home: "Fish, birds, pups and pet supplies.",
        Pets: "Guppies, lovebirds and labrador pups.",
        Feed: "Pedigree, drools and fish feed in stock.",
        Boarding: "Weekend boarding ₹300 per day.",
      }} />
    </Stage>
  );
}
export function PoojaStoreNav() {
    return (
    <Stage hint="Floating drop hamburger for the pooja store.">
      <Nav brand="Shubha Pooja Stores" icon={SparklesIcon} drawer="drop" links={["Home", "Daily", "Festival", "Silver"]} sections={{
        Home: "Everything for daily and festival pooja.",
        Daily: "Agarbatti, camphor, kumkum and oil.",
        Festival: "Ganesh and Diwali kits from ₹499.",
        Silver: "Silver lamps and pooja coins on order.",
      }} />
    </Stage>
  );
}
export function LuggageShopNav() {
  return (
    <Stage hint="Spring circle hamburger for the luggage shop.">
      <Nav brand="Travel Light" icon={Luggage01Icon} drawer="circle" links={["Home", "Trolleys", "Bags", "Repair"]} sections={{
        Home: "Trolleys, duffels and school bags.",
        Trolleys: "Hard case trolleys from ₹2,499.",
        Bags: "College and office bags from ₹699.",
        Repair: "Zip and wheel repair while you wait.",
      }} />
    </Stage>
  );
}
