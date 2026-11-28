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

export function UserMenuNavbar() {
  const [open, setOpen] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const items = [
    { icon: UserIcon, label: "Your profile" },
    { icon: Settings01Icon, label: "Settings" },
    { icon: CreditCardIcon, label: "Billing" },
  ];
  return (
    <Stage hint="Open the account menu; Sign out flips the navbar state.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="text-[13px] font-bold tracking-tight text-foreground">studio</span>
          <span className="ml-auto" />
          {signedOut ? (
            <button onClick={() => setSignedOut(false)} className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">Sign in</button>
          ) : (
            <span className="relative">
              <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-1.5 rounded-full transition-transform active:scale-95">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">BM</span>
                <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: -3 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -3 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    style={{ transformOrigin: "100% 0%" }}
                    className="absolute right-0 top-full z-20 mt-1.5 w-48 max-w-[80vw] rounded-lg border border-border bg-popover p-1 shadow-xl"
                  >
                    <div className="border-b border-border px-2.5 py-2">
                      <p className="text-[12px] font-semibold text-popover-foreground">Bandi Maya</p>
                      <p className="text-[10.5px] text-muted-foreground">bandi@studio.co</p>
                    </div>
                    <div className="py-1">
                      {items.map((it) => (
                        <button key={it.label} onClick={() => setOpen(false)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted">
                          <HugeiconsIcon icon={it.icon} size={13} className="text-muted-foreground" /> {it.label}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => { setSignedOut(true); setOpen(false); }} className="flex w-full items-center gap-2 rounded-md border-t border-border px-2.5 py-1.5 text-left text-[12px] text-destructive transition-colors hover:bg-destructive/10">
                      <HugeiconsIcon icon={Logout01Icon} size={13} /> Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </span>
          )}
        </div>
        <p className="p-3 text-[11.5px] text-muted-foreground">
          {signedOut ? "Signed out - the menu is gone and Sign in is back." : "Signed in as Bandi Maya. The account menu has profile, settings and billing."}
        </p>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* CartPreviewNav: cart button with count and a mini cart dropdown       */

interface CartItem { id: string; name: string; price: number; qty: number }

export function CartPreviewNav() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<CartItem[]>([
    { id: "a", name: "Studio headphones", price: 89, qty: 1 },
    { id: "b", name: "Desk mat", price: 24, qty: 2 },
  ]);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);
  const bump = (id: string, d: number) =>
    setItems((is) => is.map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + d) } : i)).filter((i) => i.qty > 0));
  return (
    <Stage hint="Open the cart; quantity controls update the subtotal live.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="text-[13px] font-bold tracking-tight text-foreground">shop</span>
          <button className="rounded-md px-2 py-1 text-[11.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Catalog</button>
          <span className="relative ml-auto">
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Cart" className="relative rounded-md p-1.5 text-foreground transition-all hover:bg-muted active:scale-95">
              <HugeiconsIcon icon={ShoppingCart01Icon} size={16} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span key={count} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className="absolute right-0 top-full z-20 mt-1.5 w-56 max-w-[80vw] rounded-lg border border-border bg-popover p-2 shadow-xl"
                >
                  {items.length === 0 && <p className="py-4 text-center text-[11.5px] text-muted-foreground">Your cart is empty.</p>}
                  {items.map((i) => (
                    <div key={i.id} className="flex items-center gap-2 rounded-md px-1 py-1.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-[9px] font-bold text-muted-foreground">{i.name[0]}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11.5px] font-medium text-popover-foreground">{i.name}</span>
                        <span className="block text-[10px] text-muted-foreground">${i.price}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <button aria-label="Decrease" onClick={() => bump(i.id, -1)} className="flex h-5 w-5 items-center justify-center rounded border border-border text-[11px] text-foreground transition-all hover:bg-muted active:scale-90">-</button>
                        <span className="w-4 text-center text-[11px] font-semibold text-popover-foreground">{i.qty}</span>
                        <button aria-label="Increase" onClick={() => bump(i.id, 1)} className="flex h-5 w-5 items-center justify-center rounded border border-border text-[11px] text-foreground transition-all hover:bg-muted active:scale-90">+</button>
                      </span>
                    </div>
                  ))}
                  {items.length > 0 && (
                    <div className="mt-1 border-t border-border pt-2">
                      <p className="mb-1.5 flex justify-between px-1 text-[11.5px] font-semibold text-popover-foreground"><span>Subtotal</span><span>${total}</span></p>
                      <button onClick={() => setOpen(false)} className="w-full rounded-md bg-primary px-2 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">Checkout</button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </div>
        <p className="p-3 text-[11.5px] text-muted-foreground">{count} item{count === 1 ? "" : "s"} in the cart{count ? `, $${total} subtotal` : ""}.</p>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* StickyShrinkHeader: hero header compacts into a slim bar on scroll    */

export function StickyShrinkHeader() {
  const [compact, setCompact] = useState(false);
  return (
    <Stage hint="Scroll inside the card: the big header compacts to a bar.">
      <div className="relative h-[300px] w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className={`sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur transition-all duration-300 ${compact ? "px-3 py-2" : "px-4 py-4"}`}>
          <div className="flex items-center gap-2">
            <span className={`rounded-lg bg-primary/10 text-primary transition-all duration-300 ${compact ? "p-1" : "p-2"}`}>
              <HugeiconsIcon icon={Home01Icon} size={compact ? 13 : 17} />
            </span>
            <span className="min-w-0">
              <span className={`block font-bold tracking-tight text-foreground transition-all duration-300 ${compact ? "text-[13px]" : "text-[17px]"}`}>Library</span>
              {!compact && <span className="block text-[11px] text-muted-foreground">128 saved articles and videos</span>}
            </span>
            <button className="ml-auto rounded-md p-1.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90" aria-label="Search">
              <HugeiconsIcon icon={Search01Icon} size={compact ? 14 : 16} />
            </button>
          </div>
        </div>
        <div onScroll={(e) => setCompact(e.currentTarget.scrollTop > 24)} className="h-full space-y-2 overflow-y-auto p-3">
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-lg bg-muted/50 p-2.5">
              <span className="h-8 w-8 shrink-0 rounded-md bg-primary/10" />
              <span className="min-w-0">
                <span className="block truncate text-[11.5px] font-medium text-foreground">Saved item {i + 1}</span>
                <span className="block text-[10px] text-muted-foreground">Saved 2 days ago</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* ToolbarOverflowMenu: extra actions live in a working overflow menu    */

export function ToolbarOverflowMenu() {
  const [open, setOpen] = useState(false);
  const [faved, setFaved] = useState(false);
  const [shared, setShared] = useState(false);
  const overflow = [
    { icon: Share08Icon, label: "Share", fn: () => setShared(true) },
    { icon: CreditCardIcon, label: "Billing portal", fn: () => {} },
    { icon: Settings01Icon, label: "Preferences", fn: () => {} },
  ];
  return (
    <Stage hint="The toolbar keeps two actions visible; the rest are in the menu.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-1 border-b border-border px-2.5 py-2">
          <span className="mr-auto truncate text-[12.5px] font-semibold text-foreground">Q3 brand refresh</span>
          <button
            aria-label="Favorite"
            aria-pressed={faved}
            onClick={() => setFaved(!faved)}
            className={`rounded-md p-1.5 transition-all active:scale-90 ${faved ? "text-amber-500" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
          >
            <HugeiconsIcon icon={FavouriteIcon} size={14} />
          </button>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="More actions" className="rounded-md p-1.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
              <HugeiconsIcon icon={MoreHorizontalIcon} size={14} />
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className="absolute right-0 top-full z-20 mt-1 w-44 max-w-[80vw] rounded-lg border border-border bg-popover p-1 shadow-xl"
                >
                  {overflow.map((a) => (
                    <button key={a.label} onClick={() => { a.fn(); setOpen(false); }} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted">
                      <HugeiconsIcon icon={a.icon} size={13} className="text-muted-foreground" /> {a.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </div>
        <p className="p-3 text-[11.5px] text-muted-foreground">
          {faved ? "Added to favorites. " : ""}{shared ? "Share sheet opened. " : ""}Favorite and the overflow menu both act on the document.
        </p>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* BackNavHeader: mobile detail header with back, title, actions         */

export function BackNavHeader() {
  const [popped, setPopped] = useState(false);
  const [shared, setShared] = useState(false);
  if (popped) {
    return (
      <Stage hint="Back popped the detail page; reopen it from the list.">
        <div className="w-full max-w-[400px] rounded-xl border border-border bg-card shadow-sm">
          <div className="border-b border-border px-3 py-2.5 text-[12.5px] font-semibold text-foreground">Transactions</div>
          <button onClick={() => setPopped(false)} className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-muted">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">IN</span>
            <span className="flex-1">
              <span className="block text-[12px] font-medium text-foreground">Invoice #2041</span>
              <span className="block text-[10.5px] text-muted-foreground">$1,240.00 - overdue</span>
            </span>
            <HugeiconsIcon icon={ChevronRightIcon} size={13} className="text-muted-foreground" />
          </button>
        </div>
      </Stage>
    );
  }
  return (
    <Stage hint="Back returns to the list; Share shows a copied confirmation.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-1 border-b border-border px-2 py-1.5">
          <button onClick={() => setPopped(true)} aria-label="Back" className="flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[12px] font-medium text-primary transition-all hover:bg-primary/10 active:scale-95">
            <HugeiconsIcon icon={ChevronLeftIcon} size={14} /> Back
          </button>
          <span className="flex-1 truncate text-center text-[12.5px] font-semibold text-foreground">Invoice #2041</span>
          <button onClick={() => setShared(true)} aria-label="Share" className="rounded-md p-1.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
            <HugeiconsIcon icon={Share08Icon} size={14} />
          </button>
        </div>
        <div className="space-y-2 p-3">
          <p className="text-[12px] text-muted-foreground">Due May 2 - $1,240.00</p>
          <AnimatePresence>
            {shared && (
              <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease: EASE_OUT }} className="flex items-center gap-1.5 rounded-lg bg-muted/70 px-2.5 py-1.5 text-[11px] text-foreground">
                <HugeiconsIcon icon={Tick01Icon} size={11} className="text-emerald-500" /> Invoice link copied to share.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* PageHeaderNav: breadcrumb + title + actions that collapse on mobile   */

export function PageHeaderNav() {
  const [published, setPublished] = useState(false);
  const [crumb, setCrumb] = useState("Projects");
  return (
    <Stage hint="A dashboard page header; Publish flips to a live state.">
      <div className="w-full max-w-[440px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <nav className="mb-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
          {["Projects", "Q3 brand refresh"].map((c, i) => (
            <span key={c} className="flex items-center gap-1">
              {i > 0 && <span className="text-border">/</span>}
              <button
                onClick={() => setCrumb(c)}
                className={`rounded px-1 py-0.5 transition-colors hover:bg-muted hover:text-foreground ${i === 1 ? "font-medium text-foreground" : ""}`}
              >
                {c}
              </button>
            </span>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="mr-auto text-[15px] font-bold tracking-tight text-foreground">Q3 brand refresh</h3>
          <button className="rounded-lg border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95">
            <span className="hidden sm:inline">Duplicate</span>
            <HugeiconsIcon icon={Share08Icon} size={13} className="sm:hidden" />
          </button>
          <button
            onClick={() => setPublished(!published)}
            className={`rounded-lg px-3 py-1.5 text-[11.5px] font-semibold transition-all active:scale-95 ${published ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-primary text-primary-foreground hover:opacity-90"}`}
          >
            {published ? (
              <span className="flex items-center gap-1"><HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} /> Live</span>
            ) : "Publish"}
          </button>
        </div>
        <p className="mt-2.5 rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
          Breadcrumb last clicked: <b className="font-semibold text-foreground">{crumb}</b>. Status: {published ? "live" : "draft"}.
        </p>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* NavbarLiveSearch: search inside the navbar filters the list below     */

const DOCS = ["Getting started", "Billing and plans", "API reference", "Webhooks", "Changelog", "Security"];

export function NavbarLiveSearch() {
  const [q, setQ] = useState("");
  const matches = DOCS.filter((d) => d.toLowerCase().includes(q.toLowerCase()));
  return (
    <Stage hint="Type in the navbar search; the docs list filters live.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="text-[13px] font-bold tracking-tight text-foreground">docs</span>
          <span className="relative ml-auto w-40 max-w-[55%]">
            <HugeiconsIcon icon={Search01Icon} size={13} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search docs"
              className="h-8 w-full rounded-md border border-input bg-background py-1.5 pl-7 pr-6 text-[11.5px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
            {q && (
              <button aria-label="Clear search" onClick={() => setQ("")} className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground">
                <HugeiconsIcon icon={Cancel01Icon} size={11} />
              </button>
            )}
          </span>
        </div>
        <div className="p-2">
          <AnimatePresence mode="popLayout">
            {matches.map((d) => (
              <motion.button
                key={d}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                onClick={() => setQ(d)}
                className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[12px] text-foreground transition-colors hover:bg-muted"
              >
                {d}
                <span className="text-[10px] text-muted-foreground">Open</span>
              </motion.button>
            ))}
          </AnimatePresence>
          {matches.length === 0 && <p className="py-3 text-center text-[11.5px] text-muted-foreground">No docs match "{q}".</p>}
        </div>
      </div>
    </Stage>
  );
}
