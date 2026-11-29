"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.23, 1, 0.32, 1] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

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
const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* Combobox batch FR. */

/* 1. Email chips: type an address, comma or Enter turns it into a chip. Invalid ones stay outlined. Closest: MultiTagCombobox. */
export function EmailChips() {
  const [chips, setChips] = useState<string[]>(["maya@studio.in"]);
  const [q, setQ] = useState("");
  const ok = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  const commit = () => { const v = q.trim().replace(/,$/, ""); if (v && !chips.includes(v)) setChips((c) => [...c, v]); setQ(""); };
  return (
    <Stage top hint="Type an address, then comma or Enter. Backspace removes the last chip.">
      <div className="w-full max-w-[320px]">
        <label className="mb-1 block text-xs text-muted-foreground" htmlFor="fr-email">To</label>
        <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-border bg-background p-1.5 focus-within:ring-2 focus-within:ring-foreground">
          {chips.map((c) => (
            <motion.span layout key={c} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18, ease: EASE }} className={"flex items-center gap-1 rounded-full py-1 pl-3 pr-1 text-xs " + (ok(c) ? "bg-muted text-foreground" : "border border-foreground text-foreground")}>
              {c}
              <button type="button" aria-label={`Remove ${c}`} onClick={() => setChips((x) => x.filter((y) => y !== c))} className="grid h-6 w-6 place-items-center rounded-full hover:bg-border"><svg width="10" height="10" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" fill="none"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
            </motion.span>
          ))}
          <input id="fr-email" value={q} onChange={(e) => { if (e.target.value.endsWith(",")) { const v = e.target.value.slice(0, -1).trim(); if (v && !chips.includes(v)) setChips((c) => [...c, v]); setQ(""); } else setQ(e.target.value); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commit(); } if (e.key === "Backspace" && !q) setChips((c) => c.slice(0, -1)); }} onBlur={commit} placeholder={chips.length ? "" : "name@email.com"} className="min-h-11 min-w-[90px] flex-1 bg-transparent px-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{chips.filter(ok).length} valid {chips.some((c) => !ok(c)) ? `, ${chips.filter((c) => !ok(c)).length} to fix` : ""}</p>
      </div>
    </Stage>
  );
}

/* 2. Ghost-text autocomplete: the rest of the best match appears faded in the field. Tab or the right arrow accepts. Closest: SearchCombobox. */
export function GhostCombobox() {
  const items = ["Bangalore", "Bhopal", "Chennai", "Chandigarh", "Delhi", "Goa", "Hyderabad", "Jaipur", "Kochi", "Mumbai", "Pune"];
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState("");
  const m = q ? items.find((x) => x.toLowerCase().startsWith(q.toLowerCase())) : undefined;
  const accept = () => { if (m) { setQ(m); setPicked(m); } };
  return (
    <Stage top hint="Start typing a city. Tab or the right arrow accepts the ghost text.">
      <div className="w-full max-w-[300px]">
        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center px-3 text-sm"><span className="invisible whitespace-pre">{q}</span><span className="text-muted-foreground/60">{m ? m.slice(q.length) : ""}</span></div>
          <input role="combobox" aria-expanded={!!m} aria-autocomplete="inline" aria-label="City" value={q} onChange={(e) => { setQ(e.target.value); setPicked(""); }} onKeyDown={(e) => { if ((e.key === "Tab" || e.key === "ArrowRight") && m && m !== q) { e.preventDefault(); accept(); } if (e.key === "Enter") accept(); }} placeholder="Where to?" className="min-h-11 w-full rounded-xl border border-border bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground" />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground"><span>{m && m !== q ? "Tab to accept" : "\u00a0"}</span><span aria-live="polite">{picked ? `Going to ${picked}` : ""}</span></div>
      </div>
    </Stage>
  );
}

/* 3. Recent and match-highlight combobox: recents show first, matches bold the typed letters. Closest: SearchCombobox. */
export function RecentCombobox() {
  const all = ["Ananya Shah", "Arjun Mehta", "Meera Iyer", "Noor Khan", "Sam Cole", "Rohan Das"];
  const [recent, setRecent] = useState(["Meera Iyer", "Sam Cole"]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(0);
  const [val, setVal] = useState("");
  const list = q ? all.filter((x) => x.toLowerCase().includes(q.toLowerCase())) : recent;
  const pick = (n: string) => { setVal(n); setQ(""); setOpen(false); setRecent((r) => [n, ...r.filter((x) => x !== n)].slice(0, 3)); };
  const hl = (n: string) => { const i = q ? n.toLowerCase().indexOf(q.toLowerCase()) : -1; return i < 0 ? n : <>{n.slice(0, i)}<b className="font-semibold">{n.slice(i, i + q.length)}</b>{n.slice(i + q.length)}</>; };
  return (
    <Stage top hint="Focus to see recents. Type to search everyone. Arrows and Enter pick.">
      <div className="relative w-full max-w-[300px]">
        <input role="combobox" aria-expanded={open} aria-controls="fr-recent" aria-label="Person" value={q} placeholder={val || "Find a person"} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)} onChange={(e) => { setQ(e.target.value); setAct(0); setOpen(true); }} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => Math.min(list.length - 1, a + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(0, a - 1)); } if (e.key === "Enter" && list[act]) { e.preventDefault(); pick(list[act]); } if (e.key === "Escape") setOpen(false); }} className="min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground placeholder:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground" />
        {open && (
          <motion.ul id="fr-recent" role="listbox" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15, ease: EASE }} className="absolute inset-x-0 top-12 z-20 rounded-xl border border-border bg-background p-1 shadow-md">
            {!q && <li className="px-3 pb-1 pt-2 text-[11px] uppercase tracking-wide text-muted-foreground">Recent</li>}
            {list.length === 0 && <li className="px-3 py-3 text-sm text-muted-foreground">No one found</li>}
            {list.map((n, i) => (
              <li key={n} role="option" aria-selected={i === act} onMouseDown={(e) => { e.preventDefault(); pick(n); }} onMouseEnter={() => setAct(i)} className={"flex min-h-11 cursor-pointer items-center rounded-lg px-3 text-sm text-foreground " + (i === act ? "bg-muted" : "")}>{hl(n)}</li>
            ))}
          </motion.ul>
        )}
      </div>
    </Stage>
  );
}
