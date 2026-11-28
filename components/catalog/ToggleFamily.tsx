"use client";
import "./ToggleFamily.css";

import * as React from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Sun03Icon,
  Moon02Icon,
  Tick01Icon,
  Cancel01Icon,
  ChevronRightIcon,
  BellRingIcon,
  BellOffIcon,
  ViewIcon,
  ViewOffIcon,
  StarIcon,
} from "@hugeicons/core-free-icons";

/* ------------------------------------------------------------------ */
/* shared helpers                                                      */
/* ------------------------------------------------------------------ */

const SPRING = { type: "spring", stiffness: 500, damping: 32, mass: 0.7 } as const;
const SOFT = { type: "spring", stiffness: 320, damping: 26, mass: 0.9 } as const;

/** Spring transition that collapses to instant when reduced motion is on. */
function useT(base: Record<string, unknown> = SPRING) {
  const reduce = useReducedMotion();
  return (reduce ? { duration: 0 } : base) as never;
}

/** Row shell used by the toggle demos: title, description, control. */
function Row({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="tf-row">
      <div className="tf-row-text">
        <span className="tf-row-title">{title}</span>
        {sub ? <span className="tf-row-sub">{sub}</span> : null}
      </div>
      {children}
    </div>
  );
}

/** Thumb x offset for a 52px track; pass track/thumb widths for others. */
function useThumbX(on: boolean, travel: number) {
  const x = useMotionValue(on ? travel : 0);
  const reduce = useReducedMotion();
  React.useEffect(() => {
    const target = on ? travel : 0;
    if (reduce) {
      x.jump(target);
      return;
    }
    const c = animate(x, target, { type: "spring", stiffness: 520, damping: 30, mass: 0.7 });
    return () => c.stop();
  }, [on, travel, reduce, x]);
  return x;
}

/** Cross-fade + rotate swap between two icons. */
function IconSwap({ on, a, b, size = 15 }: { on: boolean; a: any; b: any; size?: number }) {
  const t = useT({ duration: 0.18, ease: "easeOut" });
  return (
    <span className="tf-ic-wrap" style={{ position: "relative", width: size, height: size }}>
      <motion.span
        className="tf-ic"
        initial={false}
        animate={on ? { opacity: 0, rotate: -70, scale: 0.5 } : { opacity: 1, rotate: 0, scale: 1 }}
        transition={t}
      >
        <HugeiconsIcon icon={a} size={size} strokeWidth={1.8} />
      </motion.span>
      <motion.span
        className="tf-ic"
        initial={false}
        animate={on ? { opacity: 1, rotate: 0, scale: 1 } : { opacity: 0, rotate: 70, scale: 0.5 }}
        transition={t}
      >
        <HugeiconsIcon icon={b} size={size} strokeWidth={1.8} />
      </motion.span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* v01 · Classic capsule switch with a spring thumb                    */
/* ------------------------------------------------------------------ */

export function ClassicSwitch() {
  const [on, setOn] = React.useState(true);
  const x = useThumbX(on, 21);
  const t = useT();
  return (
    <div className="tf">
      <Row title="Airplane mode" sub="All wireless connections off">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Airplane mode"
          className="tf-switch"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }} whileTap={{ scale: 0.88 }} transition={t} />
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v02 · Sun/moon icon swap inside the thumb                           */
/* ------------------------------------------------------------------ */

export function IconSwitch() {
  const [on, setOn] = React.useState(false);
  const x = useThumbX(on, 21);
  return (
    <div className="tf">
      <Row title="Dark mode" sub="Easier on the eyes at night">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Dark mode"
          className="tf-switch"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }}>
            <IconSwap on={on} a={Sun03Icon} b={Moon02Icon} />
          </motion.span>
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v03 · ON/OFF words sliding inside the track                         */
/* ------------------------------------------------------------------ */

export function TextSwitch() {
  const [on, setOn] = React.useState(true);
  const x = useThumbX(on, 45);
  return (
    <div className="tf">
      <Row title="Public profile" sub="Anyone can find you">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Public profile"
          className="tf-switch tf-text-track"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <span className="tf-text-word off" style={{ opacity: on ? 0.4 : 1 }}>OFF</span>
          <span className="tf-text-word on" style={{ opacity: on ? 1 : 0.4 }}>ON</span>
          <motion.span className="tf-thumb" style={{ x }} />
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v04 · Thumb squishes and stretches with velocity                    */
/* ------------------------------------------------------------------ */

export function SquishSwitch() {
  const [on, setOn] = React.useState(false);
  const x = useThumbX(on, 22);
  const scaleX = useSpring(1, { stiffness: 400, damping: 18 });
  const reduce = useReducedMotion();
  const prev = React.useRef(0);
  React.useEffect(() => {
    if (reduce) return;
    const unsub = x.on("change", (v) => {
      const velocity = Math.abs(v - prev.current);
      prev.current = v;
      scaleX.set(Math.min(1 + velocity * 0.06, 1.45));
    });
    return unsub;
  }, [x, scaleX, reduce]);
  return (
    <div className="tf">
      <Row title="Auto save" sub="Drafts save as you type">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Auto save"
          className="tf-switch"
          style={{ ["--w" as never]: "54px" }}
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x, scaleX }} />
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v05 · Tick and cross morph in the thumb                             */
/* ------------------------------------------------------------------ */

export function TickCrossSwitch() {
  const [on, setOn] = React.useState(true);
  const x = useThumbX(on, 21);
  return (
    <div className="tf">
      <Row title="Two-factor auth" sub="Extra security at sign in">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Two-factor auth"
          className="tf-switch"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }}>
            <IconSwap on={on} a={Cancel01Icon} b={Tick01Icon} />
          </motion.span>
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v06 · Soft primary glow when enabled                                */
/* ------------------------------------------------------------------ */

export function GlowSwitch() {
  const [on, setOn] = React.useState(true);
  const x = useThumbX(on, 21);
  return (
    <div className="tf">
      <Row title="Smart suggestions" sub="Show ideas while you work">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Smart suggestions"
          className="tf-switch tf-glow"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }} />
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v07 · Slide to confirm, springs back when released early            */
/* ------------------------------------------------------------------ */

export function SlideConfirm() {
  const [done, setDone] = React.useState(false);
  const reduce = useReducedMotion();
  const softT = useT(SOFT);
  const track = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const travel = () => {
    const el = track.current;
    return el ? el.clientWidth - 44 : 200;
  };
  const fill = useTransform(x, (v) => Math.min(1, Math.max(0, (v + 22) / Math.max(1, travel() + 44))));
  const finish = () => {
    setDone(true);
    if (reduce) x.jump(travel());
    else animate(x, travel(), { type: "spring", stiffness: 400, damping: 28 });
  };
  const release = () => {
    if (x.get() >= travel() * 0.75) {
      finish();
      return;
    }
    if (reduce) x.jump(0);
    else animate(x, 0, { type: "spring", stiffness: 350, damping: 24 });
  };
  return (
    <div className="tf">
      <div
        ref={track}
        className="tf-slide"
        data-done={done}
        role="button"
        tabIndex={0}
        aria-label={done ? "Confirmed" : "Slide to confirm"}
        onKeyDown={(e) => {
          if (!done && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            finish();
          }
        }}
      >
        <motion.span className="tf-slide-fill" style={{ scaleX: done ? 1 : fill }} />
        <span className="tf-slide-label">{done ? "Confirmed" : "Slide to confirm"}</span>
        {!done && (
          <motion.span
            className="tf-slide-thumb"
            style={{ x }}
            drag="x"
            dragConstraints={track}
            dragElastic={0}
            dragMomentum={false}
            onDragEnd={release}
          >
            <HugeiconsIcon icon={ChevronRightIcon} size={18} strokeWidth={2} />
          </motion.span>
        )}
        {done && (
          <motion.span
            className="tf-slide-thumb"
            style={{ x: travel() }}
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={softT}
          >
            <HugeiconsIcon icon={Tick01Icon} size={18} strokeWidth={2.2} />
          </motion.span>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v08 · Three-state segmented capsule (Off / Auto / On)               */
/* ------------------------------------------------------------------ */

export function TriStateSegment() {
  const [active, setActive] = React.useState(1);
  const t = useT(SOFT);
  const labels = ["Off", "Auto", "On"];
  return (
    <div className="tf">
      <div className="tf-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 12 }}>
        <div className="tf-row-text">
          <span className="tf-row-title">Vacation responder</span>
          <span className="tf-row-sub">Auto follows your calendar</span>
        </div>
        <div className="tf-tri" data-active={active} role="radiogroup" aria-label="Vacation responder">
          <motion.span
            className="tf-tri-ind"
            initial={false}
            animate={{ x: `${active * 100}%` }}
            transition={t}
          />
          {labels.map((l, i) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={active === i}
              data-active={active === i}
              className="tf-tri-opt"
              onClick={() => setActive(i)}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v09 · Bell gently swings when notifications turn on                 */
/* ------------------------------------------------------------------ */

export function NotifyBellSwitch() {
  const [on, setOn] = React.useState(false);
  const x = useThumbX(on, 21);
  const reduce = useReducedMotion();
  const [swing, setSwing] = React.useState(false);
  React.useEffect(() => {
    if (on && !reduce) {
      setSwing(true);
      const id = setTimeout(() => setSwing(false), 700);
      return () => clearTimeout(id);
    }
  }, [on, reduce]);
  return (
    <div className="tf">
      <Row title="Notifications" sub="Push, email and SMS">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Notifications"
          className="tf-switch"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }}>
            <motion.span
              className="tf-ic-wrap"
              animate={swing ? { rotate: [0, -18, 14, -8, 4, 0] } : { rotate: 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              style={{ transformOrigin: "50% 10%" }}
            >
              <HugeiconsIcon icon={on ? BellRingIcon : BellOffIcon} size={15} strokeWidth={1.8} />
            </motion.span>
          </motion.span>
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v10 · Eye blinks open for private mode                              */
/* ------------------------------------------------------------------ */

export function PrivacyEyeSwitch() {
  const [on, setOn] = React.useState(false);
  const x = useThumbX(on, 21);
  const t = useT({ duration: 0.2, ease: "easeOut" });
  return (
    <div className="tf">
      <Row title="Private browsing" sub="History is never saved">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Private browsing"
          className="tf-switch"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }}>
            <motion.span
              className="tf-ic-wrap"
              key={String(on)}
              initial={{ scaleY: 0.2, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={t}
            >
              <HugeiconsIcon icon={on ? ViewOffIcon : ViewIcon} size={15} strokeWidth={1.8} />
            </motion.span>
          </motion.span>
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v11 · Status dot and label cross-fade with the switch               */
/* ------------------------------------------------------------------ */

export function StatusSwitch() {
  const [on, setOn] = React.useState(true);
  const x = useThumbX(on, 21);
  const t = useT({ duration: 0.16, ease: "easeOut" });
  return (
    <div className="tf">
      <div className="tf-row tf-status" data-on={on}>
        <div className="tf-row-text">
          <span className="tf-row-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="tf-status-dot" />
            Sync
          </span>
          <span style={{ position: "relative", height: 17, display: "block", width: "100%", minWidth: 0 }} className="tf-row-sub">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={on ? "on" : "off"}
                style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis" }}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={t}
              >
                {on ? "Enabled, everything up to date" : "Paused, nothing syncs"}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Sync"
          className="tf-switch"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }} />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v12 · Star pops with a tiny sparkle burst                           */
/* ------------------------------------------------------------------ */

const SPARKS = [-140, -95, -45, 0, 45, 95, 140, 180];

export function FavStarSwitch() {
  const [on, setOn] = React.useState(false);
  const x = useThumbX(on, 21);
  const t = useT({ type: "spring", stiffness: 600, damping: 20 });
  const reduce = useReducedMotion();
  return (
    <div className="tf">
      <Row title="Favourite contact" sub="Pins to the top of your list">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Favourite contact"
          className="tf-switch"
          data-on={on}
          onClick={() => setOn((v) => !v)}
        >
          <motion.span className="tf-thumb" style={{ x }}>
            <motion.span
              className="tf-ic-wrap"
              key={String(on)}
              initial={false}
              animate={on && !reduce ? { scale: [1, 1.35, 1], rotate: [0, 18, 0] } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <HugeiconsIcon
                icon={StarIcon}
                size={15}
                strokeWidth={1.8}
                color={on ? "var(--tf-amber)" : "currentColor"}
              />
            </motion.span>
            {on && !reduce &&
              SPARKS.map((deg) => (
                <motion.span
                  key={deg}
                  className="tf-spark"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: Math.cos((deg * Math.PI) / 180) * 15,
                    y: Math.sin((deg * Math.PI) / 180) * 15,
                    opacity: 0,
                    scale: 0.3,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
              ))}
          </motion.span>
        </button>
      </Row>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export const TOGGLE_FAMILY = [
  { id: "v01", name: "ClassicSwitch", Component: ClassicSwitch },
  { id: "v02", name: "IconSwitch", Component: IconSwitch },
  { id: "v03", name: "TextSwitch", Component: TextSwitch },
  { id: "v04", name: "SquishSwitch", Component: SquishSwitch },
  { id: "v05", name: "TickCrossSwitch", Component: TickCrossSwitch },
  { id: "v06", name: "GlowSwitch", Component: GlowSwitch },
  { id: "v07", name: "SlideConfirm", Component: SlideConfirm },
  { id: "v08", name: "TriStateSegment", Component: TriStateSegment },
  { id: "v09", name: "NotifyBellSwitch", Component: NotifyBellSwitch },
  { id: "v10", name: "PrivacyEyeSwitch", Component: PrivacyEyeSwitch },
  { id: "v11", name: "StatusSwitch", Component: StatusSwitch },
  { id: "v12", name: "FavStarSwitch", Component: FavStarSwitch },
] as const;
