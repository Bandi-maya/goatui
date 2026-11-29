"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { TableIcon, Pin02Icon, ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";
import "./TableBatchA.css";

/* ================================================================
   TableBatchA - table components, batch 1.
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Column peek table ============
   A wide stats table paged in column windows: chevrons slide the
   visible window across the columns one step at a time, and tapping
   a column header pins that column beside the name column so it
   stays put while the window moves through the rest. No horizontal
   overflow, so the table fits every stage width. */

const COLS = [
  { k: "mat", label: "Mat" },
  { k: "runs", label: "Runs" },
  { k: "avg", label: "Avg" },
  { k: "hundreds", label: "100s" },
  { k: "sr", label: "SR" },
] as const;

type ColKey = (typeof COLS)[number]["k"];

const ROWS: ({ name: string } & Record<ColKey, string | number>)[] = [
  { name: "S Gill", mat: 12, runs: 890, avg: "74.1", hundreds: 4, sr: "141.2" },
  { name: "V Kohli", mat: 12, runs: 741, avg: "61.7", hundreds: 3, sr: "138.9" },
  { name: "R Sharma", mat: 11, runs: 640, avg: "58.1", hundreds: 2, sr: "152.4" },
  { name: "K Rahul", mat: 12, runs: 602, avg: "54.7", hundreds: 1, sr: "136.0" },
  { name: "S Dube", mat: 10, runs: 388, avg: "43.1", hundreds: 0, sr: "147.8" },
];

export function ColumnPeekTable() {
  const [pinned, setPinned] = React.useState<ColKey | null>("runs");
  const [start, setStart] = React.useState(0);

  const rest = COLS.filter((c) => c.k !== pinned);
  const winSize = pinned ? 2 : 3;
  const windowCols = Array.from({ length: winSize }, (_, i) => rest[(start + i) % rest.length]);
  const pinnedCol = pinned ? COLS.find((c) => c.k === pinned)! : null;
  const visible = pinnedCol ? [pinnedCol, ...windowCols] : windowCols;

  const nudge = (dir: number) => setStart((s) => (s + dir + rest.length) % rest.length);

  const togglePin = (k: ColKey) => {
    setPinned((p) => (p === k ? null : k));
    setStart(0);
  };

  return (
    <div className="tb1-stage">
      <div className="tb1-card">
        <div className="tb1-head">
          <HugeiconsIcon icon={TableIcon} size={18} className="tb1-ic" />
          <span className="tb1-title">Season stats</span>
          <span className="tb1-nav">
            <button type="button" className="tb1-chev" onClick={() => nudge(-1)} aria-label="Previous columns">
              <HugeiconsIcon icon={ChevronLeftIcon} size={16} />
            </button>
            <button type="button" className="tb1-chev" onClick={() => nudge(1)} aria-label="Next columns">
              <HugeiconsIcon icon={ChevronRightIcon} size={16} />
            </button>
          </span>
        </div>
        <div className="tb1-frame">
          <table className="tb1-table">
            <thead>
              <tr>
                <th className="tb1-name">Player</th>
                {visible.map((c) => {
                  const isPin = c.k === pinned;
                  return (
                    <th key={c.k} className={`tb1-col ${isPin ? "tb1-pin" : ""}`}>
                      <button
                        type="button"
                        className={`tb1-hbtn ${isPin ? "tb1-on" : ""}`}
                        onClick={() => togglePin(c.k)}
                        aria-pressed={isPin}
                        title={isPin ? `Unpin ${c.label}` : `Pin ${c.label}`}
                      >
                        {c.label}
                        <HugeiconsIcon icon={Pin02Icon} size={11} />
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody key={visible.map((c) => c.k).join("-")}>
              {ROWS.map((r) => (
                <tr key={r.name}>
                  <td className="tb1-name">{r.name}</td>
                  {visible.map((c) => (
                    <td key={c.k} className={`tb1-num ${c.k === pinned ? "tb1-pin" : ""}`}>
                      {r[c.k]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="tb1-hint">
          Chevrons peek across columns. Tap a header to pin it beside Player. Pinned: {pinned ?? "none"}.
        </p>
      </div>
    </div>
  );
}
