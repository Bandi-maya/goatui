"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Combobox batch FQ. Four typing-driven pickers with different jobs.      */
/* Theme variables only, 44px hit areas, no purple.                         */

const EASE = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className="relative flex flex-1 items-start justify-center rounded-lg border border-dashed border-border bg-muted/30 p-3 pt-8">
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

function useOutside(ref: React.RefObject<HTMLElement | null>, on: boolean, close: () => void) {
  useEffect(() => {
    if (!on) return;
    const h = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps
}

/* 1. Command jump: grouped commands with shortcut hints, arrow keys and Enter run the command. Closest existing: SearchCombobox. */
export function CommandJump() {
  const cmds = [
    { g: "Go to", n: "Bookings", k: "G B" }, { g: "Go to", n: "Galleries", k: "G G" }, { g: "Go to", n: "Invoices", k: "G I" },
    { g: "Create", n: "New booking", k: "N B" }, { g: "Create", n: "New invoice", k: "N I" },
  ];
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(0);
  const [ran, setRan] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useOutside(ref, open, () => setOpen(false));
  const list = useMemo(() => cmds.filter((c) => (c.g + " " + c.n).toLowerCase().includes(q.toLowerCase())), [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = (i: number) => { const c = list[i]; if (!c) return; setRan(`${c.g}: ${c.n}`); setOpen(false); setQ(""); };
  return (
    <Stage hint="Type to filter. Arrows move, Enter runs.">
      <div ref={ref} className="relative w-full max-w-[320px]">
        <input role="combobox" aria-expanded={open} aria-controls={id} aria-autocomplete="list" aria-activedescendant={open && list[act] ? `${id}-${act}` : undefined} value={q} placeholder="Jump to or create…" onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); setAct(0); }} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => Math.min(list.length - 1, a + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(0, a - 1)); } if (e.key === "Enter") { e.preventDefault(); run(act); } if (e.key === "Escape") setOpen(false); }} className="min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground" />
        <AnimatePresence>
          {open && (
            <motion.ul id={id} role="listbox" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.14, ease: EASE }} className="absolute left-0 right-0 top-full z-20 mt-1 max-h-[220px] overflow-auto rounded-xl border border-border bg-background p-1 shadow-lg">
              {list.length === 0 && <li className="px-3 py-3 text-sm text-muted-foreground">No command</li>}
              {list.map((c, i) => (
                <li key={c.n} id={`${id}-${i}`} role="option" aria-selected={i === act} onMouseEnter={() => setAct(i)} onClick={() => run(i)} className={"cursor-pointer rounded-lg px-2 " + (i === act ? "bg-muted" : "")}>
                  {(i === 0 || list[i - 1].g !== c.g) && <p className="px-1 pb-0.5 pt-2 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{c.g}</p>}
                  <div className="flex min-h-11 items-center justify-between"><span className="text-sm text-foreground">{c.n}</span><kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">{c.k}</kbd></div>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        {ran && <p className="mt-3 text-center text-xs text-muted-foreground" aria-live="polite">Ran: {ran}</p>}
      </div>
    </Stage>
  );
}

/* 2. Assignee combobox: pick several people, chosen ones stack as overlapping avatars. Closest: MultiTagCombobox. */
export function AssigneeCombobox() {
  const people = ["Aarav Rao", "Meera Iyer", "Sam Cole", "Noor Khan", "Ivy Chen"];
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<string[]>(["Meera Iyer"]);
  const ref = useRef<HTMLDivElement>(null);
  useOutside(ref, open, () => setOpen(false));
  const shown = people.filter((p) => p.toLowerCase().includes(q.toLowerCase()));
  const ini = (n: string) => n.split(" ").map((w) => w[0]).join("");
  const tone = ["bg-foreground text-background", "bg-muted text-foreground", "bg-border text-foreground"];
  return (
    <Stage hint="Select several people, the avatar stack updates.">
      <div ref={ref} className="relative w-full max-w-[320px]">
        <div className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-2 focus-within:ring-2 focus-within:ring-foreground">
          <div className="flex -space-x-2" aria-label={`${sel.length} assigned`}>
            {sel.map((s, i) => <span key={s} className={"grid h-8 w-8 place-items-center rounded-full border-2 border-background text-[11px] font-semibold " + tone[i % 3]}>{ini(s)}</span>)}
          </div>
          <input role="combobox" aria-expanded={open} aria-controls={id} value={q} placeholder={sel.length ? "Add…" : "Assign to…"} onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onKeyDown={(e) => { if (e.key === "Backspace" && !q) setSel((s) => s.slice(0, -1)); if (e.key === "Escape") setOpen(false); }} className="min-h-11 min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul id={id} role="listbox" aria-multiselectable initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.14, ease: EASE }} className="absolute left-0 right-0 top-full z-20 mt-1 max-h-[200px] overflow-auto rounded-xl border border-border bg-background p-1 shadow-lg">
              {shown.length === 0 && <li className="px-3 py-3 text-sm text-muted-foreground">Nobody found</li>}
              {shown.map((p) => {
                const on = sel.includes(p);
                return (
                  <li key={p} role="option" aria-selected={on} onClick={() => setSel((s) => (on ? s.filter((x) => x !== p) : [...s, p]))} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 hover:bg-muted">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-muted text-[11px] font-semibold text-foreground">{ini(p)}</span>
                    <span className="flex-1 text-sm text-foreground">{p}</span>
                    <span className={"grid h-5 w-5 place-items-center rounded-full border text-[10px] " + (on ? "border-foreground bg-foreground text-background" : "border-border")}>{on ? "✓" : ""}</span>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Smart date combobox: type "tomorrow", "in 3 days" or "next fri" and the matching dates appear. Closest: CreatableCombobox. */
function parseDates(q: string): { label: string; date: Date }[] {
  const t = q.trim().toLowerCase();
  const base = new Date(); base.setHours(12, 0, 0, 0);
  const add = (n: number) => { const d = new Date(base); d.setDate(d.getDate() + n); return d; };
  const out: { label: string; date: Date }[] = [];
  const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  if (!t || "today".startsWith(t)) out.push({ label: "Today", date: add(0) });
  if (!t || "tomorrow".startsWith(t)) out.push({ label: "Tomorrow", date: add(1) });
  const m = t.match(/^in (\d{1,2}) ?d?a?y?s?$/);
  if (m) out.push({ label: `In ${m[1]} days`, date: add(+m[1]) });
  days.forEach((d, i) => {
    if (t.length >= 2 && (d.startsWith(t.replace(/^next /, "").slice(0, 3)) || t.replace(/^next /, "").startsWith(d))) {
      const diff = ((i - base.getDay() + 7) % 7) || 7;
      out.push({ label: `${t.startsWith("next") ? "Next " : ""}${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][i]}`, date: add(diff + (t.startsWith("next") ? 7 : 0)) });
    }
  });
  return out.slice(0, 5);
}
export function SmartDateCombobox() {
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(0);
  const [val, setVal] = useState<Date | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useOutside(ref, open, () => setOpen(false));
  const res = useMemo(() => parseDates(q), [q]);
  const fmt = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const pick = (i: number) => { const r = res[i]; if (!r) return; setVal(r.date); setQ(r.label); setOpen(false); };
  return (
    <Stage hint='Try "tomorrow", "in 3 days" or "fri".'>
      <div ref={ref} className="relative w-full max-w-[320px]">
        <input role="combobox" aria-expanded={open} aria-controls={id} aria-autocomplete="list" value={q} placeholder="When is the shoot?" onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); setAct(0); setVal(null); }} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => Math.min(res.length - 1, a + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(0, a - 1)); } if (e.key === "Enter") { e.preventDefault(); pick(act); } if (e.key === "Escape") setOpen(false); }} className="min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground" />
        <AnimatePresence>
          {open && (
            <motion.ul id={id} role="listbox" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.14, ease: EASE }} className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-border bg-background p-1 shadow-lg">
              {res.length === 0 && <li className="px-3 py-3 text-sm text-muted-foreground">No date understood</li>}
              {res.map((r, i) => (
                <li key={r.label} role="option" aria-selected={i === act} onMouseEnter={() => setAct(i)} onClick={() => pick(i)} className={"flex min-h-11 cursor-pointer items-center justify-between rounded-lg px-3 text-sm " + (i === act ? "bg-muted" : "")}>
                  <span className="text-foreground">{r.label}</span><span className="text-xs tabular-nums text-muted-foreground">{fmt(r.date)}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        {val && !open && <p className="mt-3 text-center text-sm text-foreground" aria-live="polite">Booked for {fmt(val)}</p>}
      </div>
    </Stage>
  );
}

/* 4. Mention box: type @ inside a sentence and a small list opens at the caret line. Closest: SearchCombobox. */
export function MentionBox() {
  const people = ["aarav", "meera", "sam", "noor", "ivy"];
  const id = useId();
  const [text, setText] = useState("Sent proofs to ");
  const [act, setAct] = useState(0);
  const m = text.match(/@(\w*)$/);
  const list = m ? people.filter((p) => p.startsWith(m[1].toLowerCase())).slice(0, 4) : [];
  const open = !!m && list.length > 0;
  const pick = (p: string) => { setText((t) => t.replace(/@(\w*)$/, `@${p} `)); setAct(0); };
  return (
    <Stage hint="Type @ after the text to mention someone.">
      <div className="relative w-full max-w-[320px]">
        <textarea role="combobox" aria-expanded={open} aria-controls={id} aria-autocomplete="list" rows={3} value={text} onChange={(e) => { setText(e.target.value); setAct(0); }} onKeyDown={(e) => { if (!open) return; if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => Math.min(list.length - 1, a + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(0, a - 1)); } if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); pick(list[act]); } }} className="w-full resize-none rounded-xl border border-border bg-background p-3 text-sm leading-relaxed text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground" />
        <AnimatePresence>
          {open && (
            <motion.ul id={id} role="listbox" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12, ease: EASE }} style={{ transformOrigin: "top left" }} className="absolute left-3 top-full z-20 mt-1 w-[180px] rounded-xl border border-border bg-background p-1 shadow-lg">
              {list.map((p, i) => (
                <li key={p} role="option" aria-selected={i === act} onMouseEnter={() => setAct(i)} onPointerDown={(e) => { e.preventDefault(); pick(p); }} className={"flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm text-foreground " + (i === act ? "bg-muted" : "")}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-foreground text-[10px] font-semibold uppercase text-background">{p[0]}</span>@{p}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}
