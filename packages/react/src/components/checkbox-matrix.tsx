"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckBox, FOCUS_RING } from "./check-box";

/** Selected cells as "row:column" keys. */
export type MatrixValue = Record<string, boolean>;

export interface CheckboxMatrixProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  rows: readonly string[];
  columns: readonly string[];
  value?: MatrixValue;
  defaultValue?: MatrixValue;
  onValueChange?: (value: MatrixValue) => void;
}

const key = (r: string, c: string) => `${r}:${c}`;

/** Rows by columns of checkboxes. Row and column headers toggle a whole line. */
const CheckboxMatrix = React.forwardRef<HTMLDivElement, CheckboxMatrixProps>(
  ({ rows, columns, value, defaultValue = {}, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<MatrixValue>(defaultValue);
    const m = value ?? inner;
    const commit = (next: MatrixValue) => {
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const set = (cells: string[], on: boolean) => {
      const next = { ...m };
      for (const k of cells) next[k] = on;
      commit(next);
    };
    return (
      <div
        ref={ref}
        role="group"
        className={cn("grid w-full max-w-sm items-center gap-y-1 text-sm", className)}
        style={{ gridTemplateColumns: `1fr repeat(${columns.length}, 44px)` }}
        {...props}
      >
        <span />
        {columns.map((c) => {
          const cells = rows.map((r) => key(r, c));
          const on = cells.every((k) => m[k]);
          return (
            <button key={c} type="button" onClick={() => set(cells, !on)} className={cn("h-11 text-[11px] font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground", FOCUS_RING)}>
              {c}
            </button>
          );
        })}
        {rows.map((r) => {
          const cells = columns.map((c) => key(r, c));
          const on = cells.every((k) => m[k]);
          return (
            <React.Fragment key={r}>
              <button type="button" onClick={() => set(cells, !on)} className={cn("flex h-11 items-center text-left font-medium text-foreground", FOCUS_RING)}>
                {r}
              </button>
              {columns.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="checkbox"
                  aria-checked={!!m[key(r, c)]}
                  aria-label={`${r} ${c}`}
                  onClick={() => set([key(r, c)], !m[key(r, c)])}
                  className={cn("grid h-11 w-11 place-items-center rounded-md transition-transform duration-100 active:scale-90", FOCUS_RING)}
                >
                  <CheckBox on={!!m[key(r, c)]} />
                </button>
              ))}
            </React.Fragment>
          );
        })}
      </div>
    );
  }
);
CheckboxMatrix.displayName = "CheckboxMatrix";

export { CheckboxMatrix, key as matrixKey };
