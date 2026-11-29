"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Select batch FQ. Four different ways to pick one value.                  */
/* Theme variables only, 44px hit areas, no purple.                         */

const EASE = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint, top }: { children: React.ReactNode; hint: string; top?: boolean }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className={"relative flex flex-1 justify-center rounded-lg border border-dashed border-border bg-muted/30 p-3 " + (top ? "items-start pt-6" : "items-center")}>
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

const Chev = ({ d = "down" }: { d?: "down" | "left" | "right" }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d === "down" ? "M4 6l4 4 4-4" : d === "left" ? "M10 3.5L5.5 8l4.5 4.5" : "M6 3.5L10.5 8 6 12.5"} />
  </svg>
);

/* 1. Stepper select: previous and next chevrons slide the value sideways. Closest existing: SegmentPicker. */
export function StepperSelect() {
  const opts = ["Portrait", "Wedding", "Event", "Product", "Landscape"];
  const [i, setI] = useState(1);
  const [dir, setDir] = useState(1);
  const go = (d: number) => { setDir(d); setI((v) => (v + d + opts.length) % opts.length); };
  return (
    <Stage hint="Chevrons or arrow keys step through the list.">
      <div role="group" aria-label="Shoot type" className="flex w-full max-w-[300px] items-center justify-between rounded-xl border border-border bg-background p-1" onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}>
        <button type="button" aria-label="Previous" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-lg text-foreground transition-transform duration-100 hover:bg-muted active:scale-90"><Chev d="left" /></button>
        <div className="relative h-11 flex-1 overflow-hidden text-center" aria-live="polite">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.span key={opts[i]} custom={dir} initial={{ x: dir * 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: dir * -40, opacity: 0 }} transition={{ duration: 0.22, ease: EASE }} className="absolute inset-0 grid place-items-center text-sm font-medium text-foreground">{opts[i]}</motion.span>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-lg text-foreground transition-transform duration-100 hover:bg-muted active:scale-90"><Chev d="right" /></button>
      </div>
    </Stage>
  );
}

/* 2. Wheel select: a snap-scrolling drum with a fixed highlight band. Closest: BasicSelect. */
export function WheelSelect() {
  const opts = ["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM"];
  const ROW = 44;
  const [i, setI] = useState(3);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.scrollTo({ top: i * ROW }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const onScroll = () => {
    const el = ref.current; if (!el) return;
    setI(Math.min(opts.length - 1, Math.max(0, Math.round(el.scrollTop / ROW))));
  };
  const pick = (k: number) => { setI(k); ref.current?.scrollTo({ top: k * ROW, behavior: "smooth" }); };
  return (
    <Stage hint="Scroll, drag or use arrow keys. Tap a row to snap to it.">
      <div className="relative w-[220px] rounded-xl border border-border bg-background" style={{ height: ROW * 3 }}>
        <div className="pointer-events-none absolute inset-x-1 top-1/2 z-10 h-11 -translate-y-1/2 rounded-lg bg-muted" />
        <div ref={ref} onScroll={onScroll} role="listbox" aria-label="Start time" tabIndex={0} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); pick(Math.min(opts.length - 1, i + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); pick(Math.max(0, i - 1)); } }} className="relative z-20 h-full snap-y snap-mandatory overflow-y-auto [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground [&::-webkit-scrollbar]:hidden" style={{ paddingBlock: ROW }}>
          {opts.map((o, k) => (
            <div key={o} role="option" aria-selected={k === i} onClick={() => pick(k)} className={"grid snap-center place-items-center text-sm tabular-nums transition-all duration-150 " + (k === i ? "font-semibold text-foreground" : "text-muted-foreground")} style={{ height: ROW, transform: `scale(${k === i ? 1 : 0.9})`, opacity: Math.abs(k - i) > 1 ? 0.4 : 1 }}>{o}</div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 3. Swatch select: a listbox where every option carries a colour chip and a note. Closest: GroupedSelect. */
export function SwatchSelect() {
  const opts = [
    { n: "Warm film", c: "#d97706", s: "Soft amber tones" },
    { n: "Cold steel", c: "#0ea5e9", s: "Blue shadows" },
    { n: "Forest", c: "#16a34a", s: "Deep greens" },
    { n: "Mono", c: "#52525b", s: "Black and white" },
  ];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [act, setAct] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const h = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [open]);
  const key = (e: React.KeyboardEvent) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) { e.preventDefault(); setOpen(true); setAct(sel); return; }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => (a + 1) % opts.length); }
    if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => (a - 1 + opts.length) % opts.length); }
    if (e.key === "Enter") { e.preventDefault(); setSel(act); setOpen(false); }
    if (e.key === "Escape") setOpen(false);
  };
  return (
    <Stage top hint="Open, pick with the pointer or arrows plus Enter.">
      <div ref={box} className="relative w-full max-w-[280px]">
        <button type="button" role="combobox" aria-expanded={open} aria-controls={id} aria-haspopup="listbox" onClick={() => { setOpen((v) => !v); setAct(sel); }} onKeyDown={key} className="flex min-h-11 w-full items-center gap-3 rounded-xl border border-border bg-background px-3 text-left transition-transform duration-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
          <span className="h-5 w-5 rounded-full" style={{ background: opts[sel].c }} />
          <span className="flex-1 text-sm font-medium text-foreground">{opts[sel].n}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2, ease: EASE }} className="text-muted-foreground"><Chev /></motion.span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.ul id={id} role="listbox" initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.16, ease: EASE }} style={{ transformOrigin: "top" }} className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-border bg-background p-1 shadow-lg">
              {opts.map((o, k) => (
                <li key={o.n} role="option" aria-selected={k === sel} onMouseEnter={() => setAct(k)} onClick={() => { setSel(k); setOpen(false); }} className={"flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 " + (k === act ? "bg-muted" : "")}>
                  <span className="h-6 w-6 rounded-md" style={{ background: o.c }} />
                  <span className="flex flex-1 flex-col leading-tight"><span className="text-sm text-foreground">{o.n}</span><span className="text-[11px] text-muted-foreground">{o.s}</span></span>
                  {k === sel && <span className="text-foreground"><svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5l2.5 2.5 4.5-5.5" /></svg></span>}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4. Split select: the main button runs the remembered action, the chevron changes which one that is. Closest: BasicSelect. */
export function SplitSelect() {
  const acts = ["Send gallery", "Send invoice", "Send contract"];
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState("Nothing sent yet");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const h = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [open]);
  return (
    <Stage top hint="Main button runs the chosen action. The chevron changes it.">
      <div ref={box} className="relative flex flex-col items-center gap-3">
        <div className="flex overflow-hidden rounded-xl bg-foreground text-background">
          <button type="button" onClick={() => setLog(`${acts[sel]}: done`)} className="min-h-11 px-4 text-sm font-medium transition-opacity duration-100 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-background">{acts[sel]}</button>
          <button type="button" aria-label="Choose action" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="grid min-h-11 w-11 place-items-center border-l border-background/30 transition-opacity duration-100 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-background"><Chev /></button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div role="menu" initial={{ opacity: 0, y: -4, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.97 }} transition={{ duration: 0.15, ease: EASE }} style={{ transformOrigin: "top right" }} className="absolute right-0 top-[52px] z-20 w-[190px] rounded-xl border border-border bg-background p-1 shadow-lg">
              {acts.map((a, k) => (
                <button key={a} type="button" role="menuitemradio" aria-checked={k === sel} onClick={() => { setSel(k); setOpen(false); }} className={"flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm text-foreground hover:bg-muted " + (k === sel ? "font-semibold" : "")}>{a}{k === sel && <span aria-hidden>•</span>}</button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <p className="text-xs text-muted-foreground" aria-live="polite">{log}</p>
      </div>
    </Stage>
  );
}
