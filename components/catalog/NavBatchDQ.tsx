"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BookOpen01Icon,
  Building03Icon,
  Calendar03Icon,
  Cancel01Icon,
  DiamondIcon,
  Mail01Icon,
  Menu01Icon,
  MusicNote01Icon,
  Restaurant01Icon,
  UserLove01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 120 - Navigation. Wedding service vendors: layoutId underline, unique    */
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

export function WeddingHallNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Shubh Kalyana Mantapa" icon={Building03Icon} drawer="full" sections={{
        Home: "Halls for weddings and receptions.",
        Menu: "AC hall, open lawn, dining hall.",
        Rates: "AC hall ₹60,000 per day.",
        Contact: "Site visits every day.",
      }} />
    </Stage>
  );
}
export function WeddingCaterNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Annapurna Caterers" icon={Restaurant01Icon} drawer="rail" sections={{
        Home: "Veg catering for big functions.",
        Menu: "Breakfast, lunch, dinner menus.",
        Rates: "Lunch plate ₹280 for 200 guests.",
        Contact: "Tasting on request.",
      }} />
    </Stage>
  );
}
export function InvitationCardNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Subha Cards Press" icon={Mail01Icon} drawer="drop" sections={{
        Home: "Wedding cards and e-invites.",
        Menu: "Cards, boxes, e-video invites.",
        Rates: "Card ₹25 each, e-invite ₹500.",
        Contact: "Proof in one day.",
      }} />
    </Stage>
  );
}
export function PanditServiceNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Vedic Pandit Services" icon={BookOpen01Icon} drawer="circle" sections={{
        Home: "Pandits for rituals and homams.",
        Menu: "Wedding, griha pravesh, satyanarayana.",
        Rates: "Wedding rituals ₹11,000.",
        Contact: "Book a week ahead.",
      }} />
    </Stage>
  );
}
export function BandBajaNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Grand Band Baja" icon={MusicNote01Icon} drawer="full" sections={{
        Home: "Bands for baraat and functions.",
        Menu: "Band, dhol, shehnai, DJ.",
        Rates: "Band ₹15,000 for 3 hours.",
        Contact: "Travel within city free.",
      }} />
    </Stage>
  );
}
export function BridalMakeupNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Glow Bridal Studio" icon={UserLove01Icon} drawer="rail" sections={{
        Home: "Bridal makeup and hair styling.",
        Menu: "Bridal, party and engagement looks.",
        Rates: "Bridal look ₹12,000.",
        Contact: "Trial session ₹1,500.",
      }} />
    </Stage>
  );
}
export function JewelleryRentNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Heritage Jewellery Rental" icon={DiamondIcon} drawer="drop" sections={{
        Home: "Bridal jewellery on rent.",
        Menu: "Temple sets, kundan, haram.",
        Rates: "Set ₹2,500 for 3 days.",
        Contact: "Deposit refunded on return.",
      }} />
    </Stage>
  );
}
export function MuhuratPlannerNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Muhurat Event Planner" icon={Calendar03Icon} drawer="circle" sections={{
        Home: "Full wedding planning in one place.",
        Menu: "Date, venue, vendors, budget.",
        Rates: "Planning from ₹40,000.",
        Contact: "Free first meeting.",
      }} />
    </Stage>
  );
}
