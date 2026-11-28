"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building03Icon,
  Book01Icon,
  Cancel01Icon,
  Camera01Icon,
  Home03Icon,
  LaptopIcon,
  Menu01Icon,
  Motorbike01Icon,
  Sofa01Icon,
  WarehouseIcon,
} from "@hugeicons/core-free-icons";

/* Batch 116 - Navigation. Rental and space-hire shops: layoutId underline, unique    */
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

export function CoworkSpaceNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Desk Hub Cowork" icon={Building03Icon} drawer="full" sections={{
        Home: "Desks and cabins for small teams.",
        Menu: "Hot desk, fixed desk, cabin.",
        Rates: "Hot desk ₹250 per day, cabin ₹9,000 per month.",
        Contact: "Open 8 AM to 10 PM.",
      }} />
    </Stage>
  );
}
export function StudyRoomNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Quiet Study Room" icon={Book01Icon} drawer="rail" sections={{
        Home: "Silent study seats for exam prep.",
        Menu: "Day pass, monthly seat, locker.",
        Rates: "Day pass ₹80, month ₹1,200.",
        Contact: "Open 6 AM to 11 PM.",
      }} />
    </Stage>
  );
}
export function StorageUnitNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Safe Storage Units" icon={WarehouseIcon} drawer="drop" sections={{
        Home: "Monthly units for household goods.",
        Menu: "Small, medium and large units.",
        Rates: "Small unit ₹1,500 per month.",
        Contact: "Free pickup on large units.",
      }} />
    </Stage>
  );
}
export function BikeRentNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Ride On Bike Rentals" icon={Motorbike01Icon} drawer="circle" sections={{
        Home: "Bikes and scooters by the day.",
        Menu: "Scooter, bike, helmet add-on.",
        Rates: "Scooter ₹400 per day.",
        Contact: "ID and deposit needed.",
      }} />
    </Stage>
  );
}
export function CameraRentNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Lens Lend Rentals" icon={Camera01Icon} drawer="full" sections={{
        Home: "Cameras and lenses on rent.",
        Menu: "DSLR, lens, tripod, gimbal.",
        Rates: "DSLR kit ₹1,500 per day.",
        Contact: "Deposit refunded on return.",
      }} />
    </Stage>
  );
}
export function LaptopRentNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Laptop On Rent" icon={LaptopIcon} drawer="rail" sections={{
        Home: "Laptops for work and events.",
        Menu: "Office, design and gaming laptops.",
        Rates: "Office laptop ₹300 per day.",
        Contact: "Monthly plans available.",
      }} />
    </Stage>
  );
}
export function FurnitureRentNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Rent A Room Furniture" icon={Sofa01Icon} drawer="drop" sections={{
        Home: "Furniture sets for short stays.",
        Menu: "Bed, sofa, table, wardrobe.",
        Rates: "Full set ₹2,500 per month.",
        Contact: "Delivery and fitting included.",
      }} />
    </Stage>
  );
}
export function PgStayNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Comfort PG Stay" icon={Home03Icon} drawer="circle" sections={{
        Home: "PG rooms with meals and wifi.",
        Menu: "Single, double and triple sharing.",
        Rates: "Single room ₹7,500 per month.",
        Contact: "Visit any day after 10 AM.",
      }} />
    </Stage>
  );
}
