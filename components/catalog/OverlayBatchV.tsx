"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CallIcon,
  Cancel01Icon,
  ComputerIcon,
  FavouriteIcon,
  GridIcon,
  Layout01Icon,
  Mic01Icon,
  MinusSignIcon,
  Moon02Icon,
  PauseIcon,
  PlayIcon,
  PlusSignIcon,
  RotateLeft01Icon,
  SmartPhone01Icon,
  SmileIcon,
  TextFontIcon,
  ThumbsUpIcon,
  Timer01Icon,
  TranslateIcon,
  Tv01Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons";

/* Batch 22 - Overlays. Kowalski: bottom-up entries for sheets/modals,    */
/* ease-out, transform-only motion. Every control works.                  */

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

const fab =
  "flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground shadow-md transition-transform hover:scale-[1.03] active:scale-95";
const ghostBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";

/* 1. Accessibility quick-settings panel. */
export function AccessibilityPanelOverlay() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(14);
  const [contrast, setContrast] = useState(false);
  const [motionOff, setMotionOff] = useState(false);
  return (
    <Stage hint="Stepper resizes the sample text for real; contrast and motion toggles restyle the sample card.">
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3">
        <div className={`w-full rounded-lg border p-3 transition-colors ${contrast ? "border-foreground bg-foreground text-background" : "border-border bg-card text-foreground"}`}>
          <p style={{ fontSize: size }} className="leading-snug">
            Sample paragraph scales with the text-size stepper below.
          </p>
        </div>
        <div className="relative w-full">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className={ghostBtn}>
            <HugeiconsIcon icon={ViewIcon} size={13} className="text-muted-foreground" /> Accessibility
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={motionOff ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
                className="absolute bottom-full left-0 z-20 mb-2 w-full rounded-xl border border-border bg-popover p-2.5 shadow-lg shadow-black/5"
              >
                <p className="px-1 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Text size</p>
                <div className="flex items-center justify-between rounded-lg border border-border px-2 py-1.5">
                  <button aria-label="Smaller text" onClick={() => setSize((s) => Math.max(11, s - 1))} className="rounded-md p-1 transition-colors hover:bg-muted active:scale-90">
                    <HugeiconsIcon icon={MinusSignIcon} size={13} />
                  </button>
                  <span className="text-[12px] font-semibold tabular-nums">{size}px</span>
                  <button aria-label="Larger text" onClick={() => setSize((s) => Math.min(20, s + 1))} className="rounded-md p-1 transition-colors hover:bg-muted active:scale-90">
                    <HugeiconsIcon icon={PlusSignIcon} size={13} />
                  </button>
                </div>
                {[
                  ["High contrast sample", contrast, setContrast],
                  ["Reduce panel motion", motionOff, setMotionOff],
                ].map(([label, val, set]) => (
                  <button key={label as string} onClick={() => (set as (v: boolean) => void)(!(val as boolean))} className="mt-1.5 flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors hover:bg-muted">
                    {label as string}
                    <span className={`flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${val ? "justify-end bg-primary" : "justify-start bg-muted"}`}>
                      <motion.span layout transition={motionOff ? { duration: 0 } : { duration: 0.16 }} className="h-3 w-3 rounded-full bg-white shadow" />
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 2. Voice assistant listening overlay. */
export function VoiceAssistantOverlay() {
  const [on, setOn] = useState(false);
  const bars = [10, 16, 22, 14, 24, 12, 18];
  return (
    <Stage hint="Tap the mic: a listening overlay rises with live equalizer bars. Cancel dismisses.">
      {!on && (
        <button onClick={() => setOn(true)} className={fab}>
          <HugeiconsIcon icon={Mic01Icon} size={13} /> Ask
        </button>
      )}
      <AnimatePresence>
        {on && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="absolute inset-x-3 bottom-3 z-20 flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card p-4 shadow-lg"
          >
            <div className="flex h-7 items-end gap-1">
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ height: [h * 0.4, h, h * 0.5, h * 0.9, h * 0.4] }}
                  transition={{ duration: 1.1 + i * 0.07, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1.5 rounded-full bg-primary"
                  style={{ height: h * 0.4 }}
                />
              ))}
            </div>
            <p className="text-[12px] font-medium">Listening...</p>
            <button onClick={() => setOn(false)} className={ghostBtn}>
              <HugeiconsIcon icon={Cancel01Icon} size={12} /> Cancel
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Screen-share surface picker. */
export function ScreenSharePickerModal() {
  const surfaces = [
    ["Entire screen", ComputerIcon], ["App window", Layout01Icon], ["Browser tab", Tv01Icon], ["Phone", SmartPhone01Icon],
  ] as const;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [shared, setShared] = useState<string | null>(null);
  return (
    <Stage hint="Pick a surface, then Share confirms. The trigger chip shows what is being shared.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Tv01Icon} size={13} className="text-muted-foreground" />
        {shared ? `Sharing: ${shared}` : "Present now"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-border bg-card p-3 shadow-lg"
          >
            <p className="px-1 pb-2 text-[12px] font-semibold">Choose what to share</p>
            <div className="grid grid-cols-2 gap-1.5">
              {surfaces.map(([label, Icon], i) => (
                <button
                  key={label}
                  onClick={() => setSel(i)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-[11px] font-medium transition-all active:scale-95 ${sel === i ? "border-primary bg-primary/5 text-foreground" : "border-border text-muted-foreground hover:bg-muted"}`}
                >
                  <HugeiconsIcon icon={Icon} size={16} />
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-2.5 flex gap-1.5">
              <button onClick={() => { setOpen(false); setSel(null); }} className={`${ghostBtn} flex-1 justify-center`}>Cancel</button>
              <button
                disabled={sel === null}
                onClick={() => { setShared(surfaces[sel as number][0]); setOpen(false); setSel(null); }}
                className="flex flex-1 items-center justify-center rounded-lg bg-primary px-2.5 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all enabled:hover:opacity-90 enabled:active:scale-95 disabled:opacity-40"
              >
                Share
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Widget picker sheet with live count. */
export function WidgetPickerOverlay() {
  const widgets = ["Chart", "Table", "Notes", "Calendar", "Tasks", "Feed"] as const;
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<number[]>([0]);
  const [added, setAdded] = useState(0);
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  return (
    <Stage hint="Toggle widget cards; the footer button counts live and applies the batch.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={GridIcon} size={13} className="text-muted-foreground" />
        {added > 0 ? `${added} widgets on board` : "Add widgets"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-border bg-card p-3 shadow-lg"
          >
            <div className="grid grid-cols-3 gap-1.5">
              {widgets.map((w, i) => {
                const on = picked.includes(i);
                return (
                  <button
                    key={w}
                    onClick={() => toggle(i)}
                    className={`rounded-xl border p-2 text-center text-[11px] font-medium transition-all active:scale-95 ${on ? "border-primary bg-primary/5" : "border-border text-muted-foreground hover:bg-muted"}`}
                  >
                    <span className={`mx-auto mb-1 block h-6 w-full rounded-md ${on ? "bg-primary/20" : "bg-muted"}`} />
                    {w}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => { setAdded((a) => a + picked.length); setOpen(false); }}
              disabled={picked.length === 0}
              className="mt-2.5 w-full rounded-lg bg-primary px-2.5 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all enabled:hover:opacity-90 enabled:active:scale-95 disabled:opacity-40"
            >
              Add {picked.length} widget{picked.length === 1 ? "" : "s"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Live reactions floating over a stream. */
export function LiveReactionsOverlay() {
  const reactions = [SmileIcon, FavouriteIcon, ThumbsUpIcon] as const;
  const [flying, setFlying] = useState<{ id: number; icon: number; x: number }[]>([]);
  const [count, setCount] = useState(0);
  const send = (icon: number) => {
    const id = Date.now() + Math.random();
    setFlying((f) => [...f, { id, icon, x: 20 + Math.random() * 60 }]);
    setCount((c) => c + 1);
    window.setTimeout(() => setFlying((f) => f.filter((r) => r.id !== id)), 1600);
  };
  return (
    <Stage hint="Each tap launches a reaction that floats up the stream. The counter tracks total sends.">
      <div className="relative flex h-full w-full flex-col">
        <div className="flex flex-1 items-center justify-center rounded-lg bg-muted/60">
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> Live - {count} reactions
          </span>
          {flying.map((r) => {
            const Icon = reactions[r.icon];
            return (
              <motion.span
                key={r.id}
                initial={{ opacity: 0.9, y: 60, scale: 0.7 }}
                animate={{ opacity: 0, y: -80, scale: 1.15 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute bottom-6 text-primary"
                style={{ left: `${r.x}%` }}
              >
                <HugeiconsIcon icon={Icon} size={17} />
              </motion.span>
            );
          })}
        </div>
        <div className="mt-2 flex justify-center gap-2">
          {reactions.map((Icon, i) => (
            <button key={i} aria-label="Send reaction" onClick={() => send(i)} className="rounded-full border border-border bg-card p-2 transition-all hover:bg-muted active:scale-90">
              <HugeiconsIcon icon={Icon} size={14} />
            </button>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Selection translate bubble. */
export function TranslateBubbleOverlay() {
  const [lang, setLang] = useState<"es" | "hi">("es");
  const [done, setDone] = useState(false);
  const original = "The quick brown fox jumps over the lazy dog.";
  const results = { es: "El zorro marron rapido salta sobre el perro perezoso.", hi: "Tez bhaura lomdi aalsi kutte ke upar kood jaati hai." } as const;
  return (
    <Stage hint="Pick a target language, then Translate rewrites the selected sentence in place.">
      <div className="w-full max-w-[250px] rounded-xl border border-border bg-card p-3">
        <p className="rounded-md bg-primary/10 p-2 text-[12px] leading-relaxed text-foreground">
          {done ? results[lang] : original}
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex rounded-lg border border-border p-0.5">
            {(["es", "hi"] as const).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setDone(false); }}
                className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold uppercase transition-all active:scale-95 ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
              >
                {l}
              </button>
            ))}
          </div>
          <button onClick={() => setDone(true)} disabled={done} className={`${ghostBtn} disabled:opacity-40`}>
            <HugeiconsIcon icon={TranslateIcon} size={12} /> Translate
          </button>
          {done && (
            <button onClick={() => setDone(false)} className={ghostBtn}>
              <HugeiconsIcon icon={RotateLeft01Icon} size={12} /> Reset
            </button>
          )}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Incoming call card with a real in-call timer. */
export function IncomingCallOverlay() {
  const [state, setState] = useState<"idle" | "ringing" | "incall">("idle");
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    if (state !== "incall") return;
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [state]);
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  return (
    <Stage hint="Simulate a call: accept starts a real call timer, decline or hang up slides the card away.">
      {state === "idle" && (
        <button onClick={() => { setState("ringing"); setSecs(0); }} className={ghostBtn}>
          <HugeiconsIcon icon={CallIcon} size={13} className="text-muted-foreground" /> Simulate incoming call
        </button>
      )}
      <AnimatePresence>
        {state !== "idle" && (
          <motion.div
            initial={{ opacity: 0, y: -34 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            className="absolute inset-x-3 top-3 z-20 rounded-2xl border border-border bg-card p-3 shadow-lg"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-[12px] font-bold text-primary">AR</span>
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">Asha Rao</p>
                <p className="text-[10.5px] text-muted-foreground">
                  {state === "ringing" ? "mobile - ringing" : `in call - ${mm}:${ss}`}
                </p>
              </div>
              {state === "ringing" ? (
                <div className="flex gap-1.5">
                  <button aria-label="Decline" onClick={() => setState("idle")} className="rounded-full bg-red-500 p-2 text-white transition-transform hover:scale-105 active:scale-90">
                    <HugeiconsIcon icon={Cancel01Icon} size={13} />
                  </button>
                  <button aria-label="Accept" onClick={() => setState("incall")} className="rounded-full bg-green-500 p-2 text-white transition-transform hover:scale-105 active:scale-90">
                    <HugeiconsIcon icon={CallIcon} size={13} />
                  </button>
                </div>
              ) : (
                <button aria-label="Hang up" onClick={() => setState("idle")} className="rounded-full bg-red-500 p-2 text-white transition-transform hover:scale-105 active:scale-90">
                  <HugeiconsIcon icon={Cancel01Icon} size={13} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Floating focus-timer pill. */
export function FocusTimerOverlay() {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => window.clearInterval(t);
  }, [running]);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <Stage hint="Start the pill: the countdown really ticks. Pause and reset are live; the X docks the pill.">
      {!open && (
        <button onClick={() => setOpen(true)} className={ghostBtn}>
          <HugeiconsIcon icon={Timer01Icon} size={13} className="text-muted-foreground" /> Focus timer
        </button>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2"
          >
            <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1 pl-3 shadow-lg">
              <HugeiconsIcon icon={Timer01Icon} size={13} className="text-primary" />
              <span className="px-1 text-[13px] font-semibold tabular-nums">{mm}:{ss}</span>
              <button
                aria-label={running ? "Pause" : "Start"}
                onClick={() => setRunning(!running)}
                className="rounded-full bg-primary p-1.5 text-primary-foreground transition-transform hover:scale-105 active:scale-90"
              >
                <HugeiconsIcon icon={running ? PauseIcon : PlayIcon} size={11} />
              </button>
              <button aria-label="Reset" onClick={() => { setRunning(false); setLeft(25 * 60); }} className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted">
                <HugeiconsIcon icon={RotateLeft01Icon} size={11} />
              </button>
              <button aria-label="Close timer" onClick={() => { setOpen(false); setRunning(false); setLeft(25 * 60); }} className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted">
                <HugeiconsIcon icon={Cancel01Icon} size={11} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}
