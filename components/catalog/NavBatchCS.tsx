"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  Coffee01Icon,
  ComputerIcon,
  HeadphonesIcon,
  KeyboardIcon,
  Menu01Icon,
  MirrorIcon,
  MusicNote01Icon,
  ScissorIcon,
  StarIcon,
} from "@hugeicons/core-free-icons";

/* Batch 96 - Navigation. Personal services: layoutId underline, unique     */
/* hamburger styles per shop at small widths, every link works.             */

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

export function SalonNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Style Cut Salon" icon={ScissorIcon} drawer="full" sections={{
        Home: "Unisex salon with trained stylists.",
        Services: "Haircut, colour, spa and clean-up.",
        Rates: "Haircut ₹150, colour from ₹800.",
        Contact: "Appointments preferred on weekends.",
      }} />
    </Stage>
  );
}
export function BeautyParlourNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Lakshmi Beauty Parlour" icon={MirrorIcon} drawer="rail" sections={{
        Home: "Ladies parlour since 2005.",
        Services: "Facial, waxing, mehendi and bridal.",
        Rates: "Facial from ₹500, bridal ₹5,000.",
        Contact: "Home service within 3 km.",
      }} />
    </Stage>
  );
}
export function DanceClassNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Natya Kala Kendra" icon={MusicNote01Icon} drawer="drop" sections={{
        Home: "Bharatanatyam and folk dance classes.",
        Services: "Kids batch, senior batch, arangetram prep.",
        Rates: "₹1,200 per month, twice a week.",
        Contact: "Evening batches at the community hall.",
      }} />
    </Stage>
  );
}
export function CafeNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Filter Coffee House" icon={Coffee01Icon} drawer="circle" sections={{
        Home: "Strong filter coffee and snacks.",
        Services: "Coffee, tea, buns and sandwiches.",
        Rates: "Coffee ₹15, bun maska ₹25.",
        Contact: "Open 6 AM to 10 PM daily.",
      }} />
    </Stage>
  );
}
export function DjSoundNav() {
  return (
    <Stage hint="Staggered list hamburger for the sound service.">
      <Nav brand="Anand DJ Sounds" icon={HeadphonesIcon} drawer="full" links={["Home", "Events", "Gear", "Booking"]} sections={{
        Home: "DJ and sound for weddings and jatres.",
        Events: "Weddings, birthdays and processions.",
        Gear: "Line array, lights and smoke machine.",
        Booking: "Half-day ₹8,000 with operator.",
      }} />
    </Stage>
  );
}
export function AstrologerNav() {
  return (
    <Stage hint="Chip rail hamburger for the astrology office.">
      <Nav brand="Shastri Jyotishya" icon={StarIcon} drawer="rail" links={["Home", "Reading", "Remedies", "Visit"]} sections={{
        Home: "Vedic astrology consultations.",
        Reading: "Horoscope reading ₹500, matching ₹300.",
        Remedies: "Shanti and parihara suggestions.",
        Visit: "Mornings 8 to 11, prior phone call.",
      }} />
    </Stage>
  );
}
export function TypingInstituteNav() {
  return (
    <Stage hint="Floating drop hamburger for the typing institute.">
      <Nav brand="Victory Typing Institute" icon={KeyboardIcon} drawer="drop" links={["Home", "Courses", "Exams", "Timing"]} sections={{
        Home: "Typewriting and computer basics since 1990.",
        Courses: "Junior and senior typing, DCA course.",
        Exams: "Speed test practice every Saturday.",
        Timing: "Batches at 8 AM, 4 PM and 6 PM.",
      }} />
    </Stage>
  );
}
export function InternetCafeNav() {
  return (
    <Stage hint="Spring circle hamburger for the internet cafe.">
      <Nav brand="Net Point Cafe" icon={ComputerIcon} drawer="circle" links={["Home", "Browse", "Print", "Forms"]} sections={{
        Home: "Browsing, printing and online applications.",
        Browse: "₹30 per hour, headphones available.",
        Print: "B/W ₹2, colour ₹10 per page.",
        Forms: "Exam and job applications filled for ₹50.",
      }} />
    </Stage>
  );
}
