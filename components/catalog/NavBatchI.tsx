"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  Cancel01Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  FavouriteIcon,
  Home01Icon,
  Logout01Icon,
  MoreHorizontalIcon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  ShoppingCart01Icon,
  Tick01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/* Batch 11 - Navigation. Kowalski: transform-only motion, ease-out,     */
/* layoutId for moving indicators, press states. 360 cells are narrow:   */
/* navbars use w-full, strips wrap or scroll.                            */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

const NAV_LINKS = ["Product", "Docs", "Pricing"];

/* 1 ----------------------------------------------------------------- */
/* HideOnScrollNavbar: hides scrolling down, returns scrolling up        */

export function HideOnScrollNavbar() {
  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);
  const last = useRef(0);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const y = e.currentTarget.scrollTop;
    setHidden(y > last.current && y > 40);
    setElevated(y > 8);
    last.current = y;
  };
  return (
    <Stage hint="Scroll the page: the navbar tucks away, then returns.">
      <div className="relative h-[300px] w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <motion.header
          animate={{ y: hidden ? "-100%" : "0%" }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className={`absolute inset-x-0 top-0 z-10 flex items-center gap-1 bg-card/95 px-3 py-2 backdrop-blur transition-shadow ${elevated ? "shadow-md" : ""}`}
        >
          <span className="mr-1 text-[13px] font-bold tracking-tight text-foreground">studio</span>
          {NAV_LINKS.map((l) => (
            <button key={l} className="rounded-md px-2 py-1 text-[11.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{l}</button>
          ))}
          <button className="ml-auto rounded-md bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">Sign up</button>
        </motion.header>
        <div onScroll={onScroll} className="h-full space-y-2.5 overflow-y-auto p-3 pt-11">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="rounded-lg bg-muted/50 p-3">
              <p className="text-[12px] font-semibold text-foreground">Section {i + 1}</p>
              <p className="text-[11px] leading-4 text-muted-foreground">The bar hides as you scroll down and returns the moment you scroll up.</p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* UserMenuNavbar: avatar account dropdown inside a navbar               */

/* 3 ----------------------------------------------------------------- */
/* CartPreviewNav: cart button with count and a mini cart dropdown       */

interface CartItem { id: string; name: string; price: number; qty: number }

/* 4 ----------------------------------------------------------------- */
/* StickyShrinkHeader: hero header compacts into a slim bar on scroll    */

/* 5 ----------------------------------------------------------------- */
/* ToolbarOverflowMenu: extra actions live in a working overflow menu    */

/* 6 ----------------------------------------------------------------- */
/* BackNavHeader: mobile detail header with back, title, actions         */

/* 7 ----------------------------------------------------------------- */
/* PageHeaderNav: breadcrumb + title + actions that collapse on mobile   */

/* 8 ----------------------------------------------------------------- */
/* NavbarLiveSearch: search inside the navbar filters the list below     */

const DOCS = ["Getting started", "Billing and plans", "API reference", "Webhooks", "Changelog", "Security"];

