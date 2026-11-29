"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { GitCompareIcon, ArrowDataTransferHorizontalIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import "./DataBatchF.css";

/* ================================================================
   DataBatchF - data-display components, batch 6.
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Key-value diff grid ============
   Two config snapshots compared row by row: changed values show the
   old value struck through with the new one highlighted, and a
   changes-only filter collapses the untouched rows away. */

const DIFF_ROWS = [
  { k: "Region", o: "ap-south-1", n: "ap-south-2" },
  { k: "Instances", o: "4", n: "6" },
  { k: "Runtime", o: "node 20", n: "node 20" },
  { k: "Memory", o: "512 MB", n: "1 GB" },
  { k: "Timeout", o: "30 s", n: "30 s" },
  { k: "Log level", o: "info", n: "debug" },
];

export function KeyValueDiffGrid() {
  const [onlyChanged, setOnlyChanged] = React.useState(false);
  const changed = DIFF_ROWS.filter((r) => r.o !== r.n);
  const rows = onlyChanged ? changed : DIFF_ROWS;
  return (
    <div className="dd8-stage">
      <div className="dd8-card">
        <div className="dd8-head">
          <HugeiconsIcon icon={GitCompareIcon} size={18} className="dd8-ic" />
          <span className="dd8-title">Deploy diff</span>
          <button
            type="button"
            className={`dd8-filter ${onlyChanged ? "dd8-on" : ""}`}
            onClick={() => setOnlyChanged((v) => !v)}
            aria-pressed={onlyChanged}
          >
            <HugeiconsIcon icon={Tick02Icon} size={13} />
            {onlyChanged ? "Changes only" : "All rows"}
          </button>
        </div>
        <p className="dd8-sub">{changed.length} of {DIFF_ROWS.length} settings changed</p>
        <ul className="dd8-rows">
          {rows.map((r) => {
            const isChange = r.o !== r.n;
            return (
              <li key={r.k} className={`dd8-row ${isChange ? "dd8-changed" : ""}`}>
                <span className="dd8-key">{r.k}</span>
                <span className="dd8-vals">
                  <s className={isChange ? "" : "dd8-plain"}>{r.o}</s>
                  <HugeiconsIcon icon={ArrowDataTransferHorizontalIcon} size={12} className="dd8-arrow" />
                  <b className={isChange ? "" : "dd8-plain"}>{r.n}</b>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
