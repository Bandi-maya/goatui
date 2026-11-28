"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  FirstAidKitIcon,
  Leaf01Icon,
  Leaf02Icon,
  Leaf03Icon,
  MedicineSyrupIcon,
  Menu01Icon,
  StethoscopeIcon,
  TestTube01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 100 - Navigation. Ayurveda and herbal wellness: layoutId underline, */
/* unique hamburger styles per centre at small widths, every link works.     */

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

export function AyurvedicClinicNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Kerala Ayurveda Kendra" icon={Leaf01Icon} drawer="full" sections={{
        Home: "Traditional ayurvedic clinic with a resident vaidya.",
        Services: "Abhyanga, shirodhara and consultation.",
        Rates: "Consultation ₹300, abhyanga ₹900 per sitting.",
        Contact: "Morning and evening OP, closed Sundays.",
      }} />
    </Stage>
  );
}
export function PanchakarmaNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Panchakarma Centre" icon={Leaf02Icon} drawer="rail" sections={{
        Home: "Certified panchakarma therapy centre.",
        Services: "Vamana, virechana, basti and nasya courses.",
        Rates: "7-day course ₹8,500 including stay food.",
        Contact: "Prior assessment needed before admission.",
      }} />
    </Stage>
  );
}
export function HerbalStoreNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Vanaspati Herbal Store" icon={Leaf03Icon} drawer="drop" sections={{
        Home: "Herbal powders, oils and churnas since 1998.",
        Services: "Custom churna grinding and kadha kits.",
        Rates: "Ashwagandha ₹240, triphala ₹180 per 100 g.",
        Contact: "Door delivery of monthly medicine kits.",
      }} />
    </Stage>
  );
}
export function NaturopathyNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Prakriti Nature Cure" icon={StethoscopeIcon} drawer="circle" sections={{
        Home: "Drugless therapy and diet-based healing.",
        Services: "Mud therapy, hydrotherapy and sun baths.",
        Rates: "Day therapy ₹1,200, weekly plan ₹6,000.",
        Contact: "Inpatient rooms with satvik meals.",
      }} />
    </Stage>
  );
}
export function HomeopathyNav() {
  return (
    <Stage hint="Staggered list hamburger; every link swaps the section text.">
      <Nav brand="Homoeo Care Clinic" icon={MedicineSyrupIcon} drawer="full" sections={{
        Home: "Classical homoeopathy for chronic complaints.",
        Services: "Case taking, constitutional remedy, follow-ups.",
        Rates: "First consult ₹400, review ₹200.",
        Contact: "Evenings 5-8 PM, phone consults on request.",
      }} />
    </Stage>
  );
}
export function UnaniNav() {
  return (
    <Stage hint="Chip rail hamburger; pill chips toggle the active section.">
      <Nav brand="Unani Dawakhana" icon={FirstAidKitIcon} drawer="rail" sections={{
        Home: "Unani medicines and regimental therapies.",
        Services: "Hijama, leech therapy and massage.",
        Rates: "Hijama ₹800 per session, medicines extra.",
        Contact: "Male and female therapists available.",
      }} />
    </Stage>
  );
}
export function HerbalGardenNav() {
  return (
    <Stage hint="Floating drop hamburger; links update the panel below.">
      <Nav brand="Oushadha Herbal Garden" icon={Leaf02Icon} drawer="drop" sections={{
        Home: "Medicinal plant nursery and guided tours.",
        Services: "Plant sales, school visits, terrace garden kits.",
        Rates: "Saplings from ₹50, garden kit ₹1,500.",
        Contact: "Open all days 9 AM to 6 PM.",
      }} />
    </Stage>
  );
}
export function OilTherapyNav() {
  return (
    <Stage hint="Spring circle hamburger; bubbles pick the section.">
      <Nav brand="Taila Oil Therapy" icon={TestTube01Icon} drawer="circle" sections={{
        Home: "Medicated oil therapies for joint and skin care.",
        Services: "Kizhi, pizhichil and kati basti.",
        Rates: "Kati basti ₹700, full kizhi ₹1,400.",
        Contact: "Oil preparation batches every Monday.",
      }} />
    </Stage>
  );
}
