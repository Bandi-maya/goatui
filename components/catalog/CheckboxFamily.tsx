"use client";
import "./CheckboxFamily.css";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Tick02Icon,
  MinusSignIcon,
  FavouriteIcon,
  Bookmark02Icon,
} from "@hugeicons/core-free-icons";

const SPRING = { type: "spring", stiffness: 520, damping: 30, mass: 0.7 } as const;

function useT() {
  const reduce = useReducedMotion();
  return (reduce ? { duration: 0 } : SPRING) as never;
}

/** Hand-drawn tick that strokes in. Path length animates, nothing else. */
function DrawTick({ on, size = 14 }: { on: boolean; size?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <motion.path
        d="M3 8.5l3.2 3.2L13 4.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
      />
    </svg>
  );
}

function Line({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <label className="cf-line">
      {children}
      <span className="cf-text">
        <span className="cf-title">{title}</span>
        {sub ? <span className="cf-sub">{sub}</span> : null}
      </span>
    </label>
  );
}

/* v01 */
export function DrawnCheckbox() {
  const [on, setOn] = React.useState(true);
  const t = useT();
  return (
    <div className="cf">
      <Line title="Accept the terms" sub="You can change this later">
        <button type="button" role="checkbox" aria-checked={on} onClick={() => setOn(!on)} className="cf-box" data-on={on}>
          <motion.span className="cf-fill" initial={false} animate={{ scale: on ? 1 : 0 }} transition={t} />
          <span className="cf-mark"><DrawTick on={on} /></span>
        </button>
      </Line>
    </div>
  );
}

/* v02 */
export function RoundCheck() {
  const [on, setOn] = React.useState(false);
  const t = useT();
  return (
    <div className="cf">
      <Line title="Mark as done" sub="Moves the task to Completed">
        <button type="button" role="checkbox" aria-checked={on} onClick={() => setOn(!on)} className="cf-box cf-round" data-on={on}>
          <motion.span className="cf-fill" initial={false} animate={{ scale: on ? 1 : 0 }} transition={t} />
          <span className="cf-mark"><DrawTick on={on} /></span>
        </button>
      </Line>
    </div>
  );
}

/* v03 */
export function IndeterminateTree() {
  const items = ["Design", "Code", "Review"];
  const [sel, setSel] = React.useState<boolean[]>([true, false, true]);
  const count = sel.filter(Boolean).length;
  const state = count === 0 ? "false" : count === sel.length ? "true" : "mixed";
  const t = useT();
  const toggleAll = () => setSel(sel.map(() => count !== sel.length));
  return (
    <div className="cf cf-card">
      <Line title="All tasks" sub={`${count} of ${sel.length} selected`}>
        <button type="button" role="checkbox" aria-checked={state === "mixed" ? "mixed" : state === "true"} onClick={toggleAll} className="cf-box" data-on={state !== "false"}>
          <motion.span className="cf-fill" initial={false} animate={{ scale: state !== "false" ? 1 : 0 }} transition={t} />
          <span className="cf-mark">
            {state === "mixed" ? <HugeiconsIcon icon={MinusSignIcon} size={14} strokeWidth={2.6} /> : <DrawTick on={state === "true"} />}
          </span>
        </button>
      </Line>
      <div className="cf-children">
        {items.map((it, i) => (
          <Line key={it} title={it}>
            <button type="button" role="checkbox" aria-checked={sel[i]} onClick={() => setSel(sel.map((v, j) => (j === i ? !v : v)))} className="cf-box" data-on={sel[i]}>
              <motion.span className="cf-fill" initial={false} animate={{ scale: sel[i] ? 1 : 0 }} transition={t} />
              <span className="cf-mark"><DrawTick on={sel[i]} /></span>
            </button>
          </Line>
        ))}
      </div>
    </div>
  );
}

/* v04 */
export function CardCheckbox() {
  const plans = [
    { id: "s", name: "Starter", price: "Free", note: "For side projects" },
    { id: "p", name: "Pro", price: "$12", note: "For small teams" },
  ];
  const [sel, setSel] = React.useState<string[]>(["p"]);
  const t = useT();
  return (
    <div className="cf cf-cards">
      {plans.map((p) => {
        const on = sel.includes(p.id);
        return (
          <button key={p.id} type="button" role="checkbox" aria-checked={on} data-on={on}
            onClick={() => setSel(on ? sel.filter((x) => x !== p.id) : [...sel, p.id])} className="cf-tile">
            <span className="cf-tile-top">
              <span className="cf-title">{p.name}</span>
              <span className="cf-badge" data-on={on}>
                <motion.span className="cf-fill" initial={false} animate={{ scale: on ? 1 : 0 }} transition={t} />
                <span className="cf-mark"><DrawTick on={on} size={12} /></span>
              </span>
            </span>
            <span className="cf-price">{p.price}</span>
            <span className="cf-sub">{p.note}</span>
          </button>
        );
      })}
    </div>
  );
}

/* v05 */
export function HeartCheck() {
  const [on, setOn] = React.useState(false);
  const reduce = useReducedMotion();
  return (
    <div className="cf">
      <Line title="Save to favourites" sub="Shows up in your library">
        <motion.button type="button" role="checkbox" aria-checked={on} aria-label="Favourite" onClick={() => setOn(!on)}
          className="cf-icon cf-heart" data-on={on}
          whileTap={reduce ? undefined : { scale: 0.86 }}
          animate={reduce ? undefined : { scale: on ? [1, 1.22, 1] : 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}>
          <HugeiconsIcon icon={FavouriteIcon} size={20} strokeWidth={1.8} fill={on ? "currentColor" : "none"} />
        </motion.button>
      </Line>
    </div>
  );
}

/* v06 */
export function BookmarkCheck() {
  const [on, setOn] = React.useState(true);
  const reduce = useReducedMotion();
  return (
    <div className="cf">
      <Line title="Read later" sub="Adds to your reading list">
        <motion.button type="button" role="checkbox" aria-checked={on} aria-label="Read later" onClick={() => setOn(!on)}
          className="cf-icon cf-mark-amber" data-on={on}
          whileTap={reduce ? undefined : { scale: 0.88 }}
          animate={reduce ? undefined : { y: on ? [0, -3, 0] : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}>
          <HugeiconsIcon icon={Bookmark02Icon} size={20} strokeWidth={1.8} fill={on ? "currentColor" : "none"} />
        </motion.button>
      </Line>
    </div>
  );
}

/* v07 */
export function ChipCheckGroup() {
  const opts = ["Design", "Motion", "Frontend", "Research", "Writing"];
  const [sel, setSel] = React.useState<string[]>(["Design", "Frontend"]);
  const t = useT();
  return (
    <div className="cf" role="group" aria-label="Interests">
      <div className="cf-chips">
        {opts.map((o) => {
          const on = sel.includes(o);
          return (
            <motion.button key={o} type="button" role="checkbox" aria-checked={on} data-on={on} className="cf-chip"
              onClick={() => setSel(on ? sel.filter((x) => x !== o) : [...sel, o])} whileTap={{ scale: 0.96 }} transition={t}>
              <span className="cf-chip-tick" data-on={on}><HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.6} /></span>
              {o}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* v08 */
export function StrikeTodo() {
  const [items, setItems] = React.useState([
    { t: "Ship the pricing page", d: true },
    { t: "Reply to Anika", d: false },
    { t: "Book the dentist", d: false },
  ]);
  const t = useT();
  return (
    <div className="cf cf-card">
      {items.map((it, i) => (
        <label key={it.t} className="cf-line cf-todo">
          <button type="button" role="checkbox" aria-checked={it.d} className="cf-box cf-round" data-on={it.d}
            onClick={() => setItems(items.map((x, j) => (j === i ? { ...x, d: !x.d } : x)))}>
            <motion.span className="cf-fill" initial={false} animate={{ scale: it.d ? 1 : 0 }} transition={t} />
            <span className="cf-mark"><DrawTick on={it.d} /></span>
          </button>
          <span className="cf-strike" data-on={it.d}>{it.t}</span>
        </label>
      ))}
    </div>
  );
}

export const CHECKBOX_FAMILY = [
  { id: "v01", name: "DrawnCheckbox", Component: DrawnCheckbox },
  { id: "v02", name: "RoundCheck", Component: RoundCheck },
  { id: "v03", name: "IndeterminateTree", Component: IndeterminateTree },
  { id: "v04", name: "CardCheckbox", Component: CardCheckbox },
  { id: "v05", name: "HeartCheck", Component: HeartCheck },
  { id: "v06", name: "BookmarkCheck", Component: BookmarkCheck },
  { id: "v07", name: "ChipCheckGroup", Component: ChipCheckGroup },
  { id: "v08", name: "StrikeTodo", Component: StrikeTodo },
] as const;
