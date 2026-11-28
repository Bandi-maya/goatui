"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  CookingPotIcon,
  FireIcon,
  FlameIcon,
  IceCream01Icon,
  Menu01Icon,
  NoodlesIcon,
  Pot02Icon,
  ServingFoodIcon,
  SoupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 104 - Navigation. Street snack carts: layoutId underline, unique    */
/* hamburger styles per cart at small widths, every link works.              */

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

const LINKS = ["Home", "Menu", "Rates", "Contact"];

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

export function MomosStallNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Steamy Momos Point" icon={NoodlesIcon} drawer="full" sections={{
        Home: "Steamed and fried momos near the bus stand.",
        Menu: "Veg, chicken and paneer momos with chutney.",
        Rates: "Plate of 6 veg ₹60, chicken ₹90.",
        Contact: "Evenings 4 to 10 PM, bulk orders by phone.",
      }} />
    </Stage>
  );
}
export function FrankieCartNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Roll King Frankie" icon={ServingFoodIcon} drawer="rail" sections={{
        Home: "Egg rolls and frankies on a tawa cart.",
        Menu: "Egg roll, chicken frankie, paneer tikka roll.",
        Rates: "Egg roll ₹50, chicken frankie ₹80.",
        Contact: "Lunch and evening, outside the college gate.",
      }} />
    </Stage>
  );
}
export function PaniPuriNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Thelewala Pani Puri" icon={Pot02Icon} drawer="drop" sections={{
        Home: "Crisp puris with five flavoured waters.",
        Menu: "Pani puri, bhel, sev puri and dahi puri.",
        Rates: "Pani puri ₹30 per plate, bhel ₹40.",
        Contact: "Family packs to take home from 6 PM.",
      }} />
    </Stage>
  );
}
export function JalebiCartNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Garam Jalebi Cart" icon={FireIcon} drawer="circle" sections={{
        Home: "Hot jalebis fried fresh in front of you.",
        Menu: "Jalebi, jangri and hot milk combo.",
        Rates: "Jalebi ₹40 per 100 g, milk ₹20.",
        Contact: "Mornings 7 to 11, evenings 4 to 9.",
      }} />
    </Stage>
  );
}
export function IceCreamParlourNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Frosty Parlour" icon={IceCream01Icon} drawer="full" sections={{
        Home: "Family ice cream parlour with 24 flavours.",
        Menu: "Scoops, sundaes, shakes and kulfi sticks.",
        Rates: "Single scoop ₹40, family pack ₹280.",
        Contact: "Open 11 AM to 11 PM all days.",
      }} />
    </Stage>
  );
}
export function DosaCartNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="99 Variety Dosa Cart" icon={CookingPotIcon} drawer="rail" sections={{
        Home: "Late-night dosa cart with 99 varieties.",
        Menu: "Plain, masala, cheese and podi dosas.",
        Rates: "Plain dosa ₹40, cheese masala ₹90.",
        Contact: "Nights 7 PM to 2 AM near the junction.",
      }} />
    </Stage>
  );
}
export function PavBhajiNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Bombay Pav Bhaji" icon={SoupIcon} drawer="drop" sections={{
        Home: "Buttery pav bhaji on a big iron tawa.",
        Menu: "Pav bhaji, masala pav and cheese bhaji.",
        Rates: "Pav bhaji ₹70, extra pav ₹15.",
        Contact: "Evenings only, parcel service available.",
      }} />
    </Stage>
  );
}
export function BondaBajjiNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Evening Bonda Bajji" icon={FlameIcon} drawer="circle" sections={{
        Home: "Crisp bondas and bajjis with coconut chutney.",
        Menu: "Aloo bonda, chilli bajji, onion pakoda.",
        Rates: "Bonda ₹10 each, bajji plate ₹40.",
        Contact: "Rainy-day special combos from 4 PM.",
      }} />
    </Stage>
  );
}
