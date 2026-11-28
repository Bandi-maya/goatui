"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { FlameIcon, Tick02Icon, CheckmarkCircle02Icon, Clock01Icon } from "@hugeicons/core-free-icons";
import "./DataBatchE.css";

/* ================================================================
   DataBatchE - 3 more data-display components (batch 5).
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Habit tracker grid ============ */

const HABITS0 = [
  { name: "Read", days: [1, 1, 1, 0, 1, 1, 0] },
  { name: "Run", days: [0, 1, 0, 1, 1, 0, 1] },
  { name: "Sugar-free", days: [1, 1, 0, 1, 0, 0, 0] },
];
const DOW = ["M", "T", "W", "T", "F", "S", "S"];

export function HabitTrackerGrid() {
  const [habits, setHabits] = React.useState(HABITS0);
  const toggle = (h: number, d: number) =>
    setHabits((list) => list.map((x, i) => (i === h ? { ...x, days: x.days.map((v, j) => (j === d ? (v ? 0 : 1) : v)) } : x)));
  const streak = (x: (typeof HABITS0)[number]) => {
    let s = 0;
    for (let i = x.days.length - 1; i >= 0 && x.days[i]; i--) s++;
    return s;
  };
  return (
    <div className="dd5-stage">
      <div className="dd5-card">
        <header><h3>This week</h3><span className="dd5-muted"><HugeiconsIcon icon={FlameIcon} size={13} /> tap a cell</span></header>
        <div className="dd5-habits" role="grid" aria-label="Habit tracker">
          <span className="dd5-h-corner" />
          {DOW.map((d, i) => <span key={i} className="dd5-h-dow">{d}</span>)}
          {habits.map((h, hi) => (
            <React.Fragment key={h.name}>
              <span className="dd5-h-name">{h.name}<em>{streak(h) > 1 ? streak(h) + " day streak" : ""}</em></span>
              {h.days.map((v, di) => (
                <button key={di} type="button" role="gridcell" aria-pressed={!!v}
                  aria-label={`${h.name} on ${DOW[di]}: ${v ? "done" : "not done"}`}
                  className={"dd5-hcell" + (v ? " on" : "")} onClick={() => toggle(hi, di)}>
                  {v ? <HugeiconsIcon icon={Tick02Icon} size={11} /> : null}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>
        <p className="dd5-readout" aria-live="polite">
          {habits.reduce((t, h) => t + h.days.filter(Boolean).length, 0)} check-ins this week.
        </p>
      </div>
    </div>
  );
}

/* ============ 02 Milestone list ============ */

type Mile = { id: string; t: string; d: string; state: "done" | "now" | "next" };

const MILES0: Mile[] = [
  { id: "m1", t: "Discovery", d: "Signed off 4 Nov", state: "done" },
  { id: "m2", t: "Design freeze", d: "Done 18 Nov", state: "done" },
  { id: "m3", t: "Catalog QA", d: "Due 30 Nov", state: "now" },
  { id: "m4", t: "Public launch", d: "Due 12 Dec", state: "next" },
];

export function MilestoneList() {
  const [miles, setMiles] = React.useState<Mile[]>(MILES0);
  const complete = (id: string) =>
    setMiles((list) => {
      const idx = list.findIndex((m) => m.id === id);
      return list.map((m, i) =>
        m.id === id ? { ...m, state: "done", d: "Done today" }
        : i === idx + 1 && m.state === "next" ? { ...m, state: "now" }
        : m);
    });
  const doneCount = miles.filter((m) => m.state === "done").length;
  return (
    <div className="dd5-stage">
      <div className="dd5-card">
        <header><h3>Launch plan</h3><span className="dd5-muted">{doneCount} of {miles.length} done</span></header>
        <ul className="dd5-miles">
          {miles.map((m) => (
            <li key={m.id} className={"st-" + m.state}>
              <span className="dd5-m-dot" aria-hidden>
                {m.state === "done" ? <HugeiconsIcon icon={Tick02Icon} size={11} /> : m.state === "now" ? <HugeiconsIcon icon={Clock01Icon} size={11} /> : null}
              </span>
              <span className="dd5-m-body">
                <strong>{m.t}</strong>
                <span className="dd5-muted">{m.d}</span>
              </span>
              {m.state === "now" && (
                <button type="button" className="dd5-mini" onClick={() => complete(m.id)}>Complete</button>
              )}
            </li>
          ))}
        </ul>
        <p className="dd5-readout" aria-live="polite">
          {doneCount === miles.length ? "All milestones done. Ready to launch." : "Next up: " + (miles.find((m) => m.state !== "done")?.t || "none") + "."}
        </p>
      </div>
    </div>
  );
}

/* ============ 03 Spec sheet table ============ */

const SPEC_GROUPS = [
  { g: "Display", rows: [["Size", "6.4 in"], ["Panel", "OLED, 120 Hz"], ["Peak brightness", "2,400 nits"]] },
  { g: "Battery", rows: [["Capacity", "5,100 mAh"], ["Charging", "80 W wired"]] },
];

export function SpecSheetTable() {
  const [highlight, setHighlight] = React.useState<string | null>(null);
  return (
    <div className="dd5-stage">
      <div className="dd5-card">
        <header><h3>Spec sheet</h3><span className="dd5-muted">tap a row to pin it</span></header>
        {SPEC_GROUPS.map((g) => (
          <section key={g.g}>
            <h4>{g.g}</h4>
            <dl className="dd5-specs">
              {g.rows.map(([k, v]) => (
                <div key={k} role="button" tabIndex={0} aria-pressed={highlight === k}
                  className={"dd5-specrow" + (highlight === k ? " on" : "")}
                  onClick={() => setHighlight(highlight === k ? null : k)}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setHighlight(highlight === k ? null : k); }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <p className="dd5-readout" aria-live="polite">
          {highlight ? "Pinned: " + highlight + ". Tap again to unpin." : "5 specs in 2 groups."}
        </p>
      </div>
    </div>
  );
}
