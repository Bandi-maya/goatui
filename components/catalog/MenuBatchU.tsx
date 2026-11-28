"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  Bookmark01Icon,
  CheckmarkCircle02Icon,
  ChevronRightIcon,
  CreditCardIcon,
  Folder01Icon,
  GlobalIcon,
  HeadphonesIcon,
  Link01Icon,
  Mail01Icon,
  Mic01Icon,
  PlusSignIcon,
  Search01Icon,
  Share08Icon,
  TextFontIcon,
  Tick02Icon,
  VolumeHighIcon,
} from "@hugeicons/core-free-icons";

/* Batch 21 - Menus. Kowalski: origin-at-trigger entries, ease-out,       */
/* press states, transform-only motion. Responsive-first: compact type,   */
/* panels clamp to the card at 360. Left/right controls: chevrons only.   */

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

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95 sm:text-[11.5px]";
const item =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted";
const popCls =
  "absolute top-full z-20 mt-1.5 w-full max-w-[240px] rounded-xl border border-border bg-popover p-1.5 shadow-lg shadow-black/5";
const check = <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="ml-auto text-primary" />;

function Panel({ children, open, wide }: { children: React.ReactNode; open: boolean; wide?: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -3 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          style={{ transformOrigin: "top left" }}
          className={wide ? popCls.replace("max-w-[240px]", "max-w-[270px]") : popCls}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* 1. Language picker: search + native names. */
export function LanguagePickerMenu() {
  const langs = [
    ["English", "English"], ["Hindi", "\u0939\u093f\u0928\u094d\u0926\u0940"], ["Telugu", "\u0c24\u0c46\u0c32\u0c41\u0c17\u0c41"],
    ["Spanish", "Espa\u00f1ol"], ["French", "Fran\u00e7ais"], ["German", "Deutsch"],
    ["Japanese", "\u65e5\u672c\u8a9e"], ["Arabic", "\u0627\u0644\u0639\u0631\u0628\u064a\u0629"],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState("");
  const list = langs.filter((l) => (l[0] + l[1]).toLowerCase().includes(q.toLowerCase()));
  return (
    <Stage hint="Language picker with search. Type to filter; native script shown beside each name.">
      <div className="relative w-full max-w-[230px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={GlobalIcon} size={13} className="text-muted-foreground" />
          {langs[sel][0]}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
          </motion.span>
        </button>
        <Panel open={open}>
          <div className="mb-1 flex items-center gap-1.5 rounded-md border border-border px-2 py-1">
            <HugeiconsIcon icon={Search01Icon} size={12} className="text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search languages"
              className="w-full bg-transparent text-[12px] outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="max-h-40 overflow-y-auto">
            {list.length === 0 && <p className="px-2 py-2 text-[11px] text-muted-foreground">No matches</p>}
            {list.map((l) => {
              const idx = langs.indexOf(l);
              return (
                <button key={l[0]} onClick={() => { setSel(idx); setOpen(false); setQ(""); }} className={item}>
                  <span className="flex-1">{l[0]}</span>
                  <span className="text-[11px] text-muted-foreground">{l[1]}</span>
                  {idx === sel && check}
                </button>
              );
            })}
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 2. Accent color swatches. */
export function ColorSwatchMenu() {
  const swatches = [
    ["Blue", "#2563eb"], ["Teal", "#0d9488"], ["Green", "#16a34a"], ["Amber", "#d97706"],
    ["Red", "#dc2626"], ["Slate", "#475569"], ["Orange", "#ea580c"], ["Cyan", "#0891b2"],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Swatch grid. Picking a colour retints the trigger dot and the sample heading.">
      <div className="flex w-full max-w-[230px] flex-col items-center gap-3">
        <p className="text-[14px] font-semibold tracking-tight" style={{ color: swatches[sel][1] }}>
          Accent preview
        </p>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: swatches[sel][1] }} />
            {swatches[sel][0]}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
            </motion.span>
          </button>
          <Panel open={open}>
            <div className="grid grid-cols-4 gap-1.5 p-1">
              {swatches.map((s, i) => (
                <button
                  key={s[0]}
                  aria-label={s[0]}
                  onClick={() => { setSel(i); setOpen(false); }}
                  className="flex h-9 items-center justify-center rounded-lg transition-transform hover:scale-105 active:scale-95"
                  style={{ background: s[1] }}
                >
                  {i === sel && <HugeiconsIcon icon={Tick02Icon} size={14} className="text-white" />}
                </button>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 3. Share targets with copy-link feedback. */
export function ShareTargetsMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const copy = () => {
    setCopied(true);
    setSent(null);
    window.setTimeout(() => setCopied(false), 1400);
  };
  const pick = (t: string) => {
    setSent(t);
    setCopied(false);
    window.setTimeout(() => setSent(null), 1400);
  };
  return (
    <Stage hint="Share menu. Copy link flips to a copied state; other targets confirm inline.">
      <div className="relative w-full max-w-[230px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={Share08Icon} size={13} className="text-muted-foreground" />
          Share
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
          </motion.span>
        </button>
        <Panel open={open}>
          <button onClick={copy} className={item}>
            <HugeiconsIcon icon={copied ? Tick02Icon : Link01Icon} size={13} className={copied ? "text-primary" : "text-muted-foreground"} />
            {copied ? "Link copied" : "Copy link"}
          </button>
          <button onClick={() => pick("Email draft created")} className={item}>
            <HugeiconsIcon icon={Mail01Icon} size={13} className="text-muted-foreground" /> Email
          </button>
          <button onClick={() => pick("Shared to team space")} className={item}>
            <HugeiconsIcon icon={HeadphonesIcon} size={13} className="text-muted-foreground" /> Team space
          </button>
          {sent && <p className="px-2 pb-1 pt-1 text-[10.5px] font-medium text-primary">{sent}</p>}
        </Panel>
      </div>
    </Stage>
  );
}

/* 4. List density with live row previews. */
export function DensityMenu() {
  const opts = [
    ["Compact", "h-1", "Rows pack tight for dense tables"],
    ["Comfortable", "h-1.5", "The default balance"],
    ["Spacious", "h-2.5", "Extra room for touch"],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(1);
  return (
    <Stage hint="Density select. Each option previews its row rhythm; the choice retints the demo list below.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <div className="flex w-full flex-col gap-1 rounded-lg border border-border p-2">
          {[0, 1, 2].map((r) => (
            <div key={r} className={`${opts[sel][1]} w-full rounded-full bg-muted-foreground/25`} />
          ))}
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
            Density: {opts[sel][0]}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
            </motion.span>
          </button>
          <Panel open={open} wide>
            {opts.map((o, i) => (
              <button key={o[0]} onClick={() => { setSel(i); setOpen(false); }} className={item}>
                <span className="flex w-8 flex-col gap-1">
                  <span className={`${o[1]} w-full rounded-full bg-muted-foreground/30`} />
                  <span className={`${o[1]} w-3/4 rounded-full bg-muted-foreground/30`} />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{o[0]}</span>
                  <span className="block text-[10px] text-muted-foreground">{o[2]}</span>
                </span>
                {i === sel && check}
              </button>
            ))}
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* 5. Audio device picker with grouped selections. */
export function AudioDeviceMenu() {
  const mics = ["Built-in microphone", "USB condenser", "Headset mic"] as const;
  const speakers = ["Built-in speakers", "Studio monitors", "Bluetooth buds"] as const;
  const [open, setOpen] = useState(false);
  const [mic, setMic] = useState(1);
  const [spk, setSpk] = useState(0);
  return (
    <Stage hint="Two device groups keep independent selections; each pick shows in the trigger.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={Mic01Icon} size={13} className="text-muted-foreground" />
          <span className="max-w-[130px] truncate">{mics[mic]}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
          </motion.span>
        </button>
        <Panel open={open} wide>
          <p className="px-2 pb-0.5 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Microphone</p>
          {mics.map((m, i) => (
            <button key={m} onClick={() => setMic(i)} className={item}>
              <HugeiconsIcon icon={Mic01Icon} size={13} className="text-muted-foreground" />
              <span className="flex-1">{m}</span>
              {i === mic && check}
            </button>
          ))}
          <p className="px-2 pb-0.5 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Speakers</p>
          {speakers.map((s, i) => (
            <button key={s} onClick={() => setSpk(i)} className={item}>
              <HugeiconsIcon icon={VolumeHighIcon} size={13} className="text-muted-foreground" />
              <span className="flex-1">{s}</span>
              {i === spk && check}
            </button>
          ))}
        </Panel>
      </div>
    </Stage>
  );
}

/* 6. Payment method picker with a working add row. */
export function PaymentMethodMenu() {
  const [cards, setCards] = useState([
    { brand: "Visa", last4: "4242", exp: "08/28" },
    { brand: "Mastercard", last4: "5577", exp: "11/27" },
  ]);
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [added, setAdded] = useState(0);
  const add = () => {
    const n = added + 1;
    setCards((c) => [...c, { brand: "RuPay", last4: String(6000 + n), exp: "01/30" }]);
    setAdded(n);
  };
  return (
    <Stage hint="Card picker. Add card inserts a real entry into the list; the trigger follows the selection.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={CreditCardIcon} size={13} className="text-muted-foreground" />
          {cards[sel].brand} {"\u00b7\u00b7"} {cards[sel].last4}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
          </motion.span>
        </button>
        <Panel open={open} wide>
          {cards.map((c, i) => (
            <button key={c.last4} onClick={() => { setSel(i); setOpen(false); }} className={item}>
              <HugeiconsIcon icon={CreditCardIcon} size={13} className="text-muted-foreground" />
              <span className="flex-1">
                <span className="block font-medium">{c.brand} {"\u00b7\u00b7"} {c.last4}</span>
                <span className="block text-[10px] text-muted-foreground">Expires {c.exp}</span>
              </span>
              {i === sel && check}
            </button>
          ))}
          <button onClick={add} className={`${item} border-t border-border font-medium text-primary`}>
            <HugeiconsIcon icon={PlusSignIcon} size={13} /> Add card
          </button>
        </Panel>
      </div>
    </Stage>
  );
}

/* 7. Font family picker, each row in its own typeface. */
export function FontFamilyMenu() {
  const fonts = [
    ["Inter", "ui-sans-serif, system-ui"], ["Georgia", "Georgia, serif"], ["Mono", "ui-monospace, monospace"],
    ["System", "system-ui"], ["Rounded", "ui-rounded, system-ui"],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Every row renders in its own typeface; the trigger label follows the pick.">
      <div className="relative w-full max-w-[230px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={TextFontIcon} size={13} className="text-muted-foreground" />
          <span style={{ fontFamily: fonts[sel][1] }}>{fonts[sel][0]}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
          </motion.span>
        </button>
        <Panel open={open}>
          {fonts.map((f, i) => (
            <button key={f[0]} onClick={() => { setSel(i); setOpen(false); }} className={item}>
              <span className="flex-1" style={{ fontFamily: f[1] }}>{f[0]} AaBbGg</span>
              {i === sel && check}
            </button>
          ))}
        </Panel>
      </div>
    </Stage>
  );
}

/* 8. Bookmark-to-folder picker with an expandable subfolder. */
export function BookmarkFolderMenu() {
  const [open, setOpen] = useState(false);
  const [expand, setExpand] = useState(false);
  const [sel, setSel] = useState("Reading list");
  const roots = ["Reading list", "Design refs", "Research"] as const;
  const kids = ["Motion", "Typography"] as const;
  const pick = (f: string) => { setSel(f); setOpen(false); };
  return (
    <Stage hint="Save-to-folder menu. The nested folder expands with a chevron; the trigger shows the target.">
      <div className="relative w-full max-w-[230px]">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <HugeiconsIcon icon={Bookmark01Icon} size={13} className="text-muted-foreground" />
          Save to: {sel}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
            <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
          </motion.span>
        </button>
        <Panel open={open}>
          {roots.map((r) => (
            <button key={r} onClick={() => pick(r)} className={item}>
              <HugeiconsIcon icon={Folder01Icon} size={13} className="text-muted-foreground" />
              <span className="flex-1">{r}</span>
              {r === "Research" && (
                <span
                  role="button"
                  aria-label="Expand subfolders"
                  onClick={(e) => { e.stopPropagation(); setExpand(!expand); }}
                  className="rounded p-0.5 transition-transform hover:bg-background"
                >
                  <motion.span animate={{ rotate: expand ? 90 : 0 }} transition={{ duration: 0.18 }} className="block">
                    <HugeiconsIcon icon={ChevronRightIcon} size={12} className="text-muted-foreground" />
                  </motion.span>
                </span>
              )}
              {sel === r && check}
            </button>
          ))}
          <AnimatePresence>
            {expand && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                {kids.map((k) => (
                  <button key={k} onClick={() => pick(k)} className={`${item} pl-7`}>
                    <HugeiconsIcon icon={Folder01Icon} size={12} className="text-muted-foreground" />
                    <span className="flex-1">{k}</span>
                    {sel === k && check}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </Panel>
      </div>
    </Stage>
  );
}
