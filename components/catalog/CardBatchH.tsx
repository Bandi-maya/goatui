"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Timer02Icon, PlayIcon, PauseIcon, Delete02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import "./CardBatchH.css";

/* ================================================================
   CardBatchH - card components, batch 8.
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Multi timer card ============
   Several preset chips start independent countdowns that run at the
   same time; each row pauses, resumes and removes on its own ring. */

type KitchenTimer = { id: number; name: string; total: number; left: number; run: boolean };

const PRESETS: Array<{ name: string; secs: number }> = [
  { name: "Chai", secs: 240 },
  { name: "Pasta", secs: 540 },
  { name: "Eggs", secs: 390 },
];

const RING_R = 15.5;
const RING_C = 2 * Math.PI * RING_R;

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function MultiTimerCard() {
  const [timers, setTimers] = React.useState<KitchenTimer[]>([
    { id: 1, name: "Chai", total: 240, left: 151, run: true },
  ]);
  const nextId = React.useRef(2);

  React.useEffect(() => {
    const tick = window.setInterval(() => {
      setTimers((ts) => ts.map((x) => (x.run && x.left > 0 ? { ...x, left: x.left - 1 } : x)));
    }, 1000);
    return () => window.clearInterval(tick);
  }, []);

  const add = (name: string, secs: number) =>
    setTimers((ts) => [...ts, { id: nextId.current++, name, total: secs, left: secs, run: true }].slice(-4));
  const toggle = (id: number) =>
    setTimers((ts) => ts.map((x) => (x.id === id && x.left > 0 ? { ...x, run: !x.run } : x)));
  const remove = (id: number) => setTimers((ts) => ts.filter((x) => x.id !== id));

  const running = timers.filter((t) => t.run && t.left > 0).length;

  return (
    <div className="cb8-stage">
      <div className="cb8-card">
        <div className="cb8-head">
          <HugeiconsIcon icon={Timer02Icon} size={18} className="cb8-ic" />
          <span className="cb8-title">Kitchen timers</span>
          <span className="cb8-meta">{running ? `${running} running` : timers.length ? "all paused" : "idle"}</span>
        </div>
        <div className="cb8-chips" role="group" aria-label="Start a preset timer">
          {PRESETS.map((p) => (
            <button key={p.name} type="button" className="cb8-chip" onClick={() => add(p.name, p.secs)}>
              {p.name} <em>{fmt(p.secs)}</em>
            </button>
          ))}
        </div>
        {timers.length === 0 ? (
          <p className="cb8-empty">No timers yet. Start one from the chips above.</p>
        ) : (
          <ul className="cb8-list">
            {timers.map((t) => {
              const done = t.left === 0;
              const frac = t.total ? t.left / t.total : 0;
              return (
                <li key={t.id} className={`cb8-trow ${done ? "cb8-done" : ""}`}>
                  <button
                    type="button"
                    className="cb8-ring"
                    onClick={() => (done ? remove(t.id) : toggle(t.id))}
                    aria-label={done ? `Clear ${t.name}` : t.run ? `Pause ${t.name}` : `Resume ${t.name}`}
                  >
                    <svg viewBox="0 0 36 36" className="cb8-rsvg" aria-hidden="true">
                      <circle cx="18" cy="18" r={RING_R} className="cb8-rbg" />
                      <circle
                        cx="18" cy="18" r={RING_R}
                        className="cb8-rfg"
                        strokeDasharray={RING_C}
                        strokeDashoffset={RING_C * (1 - frac)}
                      />
                    </svg>
                    <HugeiconsIcon icon={done ? Tick02Icon : t.run ? PauseIcon : PlayIcon} size={14} />
                  </button>
                  <span className="cb8-tinfo">
                    <b>{t.name}</b>
                    <i>{done ? "Done" : t.run ? "Running" : "Paused"}</i>
                  </span>
                  <span className="cb8-time">{fmt(t.left)}</span>
                  {!done && (
                    <button type="button" className="cb8-tdel" onClick={() => remove(t.id)} aria-label={`Remove ${t.name}`}>
                      <HugeiconsIcon icon={Delete02Icon} size={15} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
