"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, Tick02Icon } from "@hugeicons/core-free-icons";

const ROWS = ["Product updates", "Mentions", "Invoice & billing", "Security alerts"];
const COLS = ["Push", "Email", "SMS"];

export default function CheckboxMatrix() {
  const [grid, setGrid] = React.useState<boolean[][]>([
    [true, true, false],
    [true, true, true],
    [false, true, false],
    [true, true, true],
  ]);

  const setCell = (r: number, c: number, v: boolean) =>
    setGrid((g) => g.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)));
  const setRow = (r: number, v: boolean) => setGrid((g) => g.map((row, ri) => (ri === r ? row.map(() => v) : row)));
  const setCol = (c: number, v: boolean) => setGrid((g) => g.map((row) => row.map((x, ci) => (ci === c ? v : x))));

  const cell = (on: boolean, mixed: boolean, label: string, onClick: () => void) => (
    <button
      type="button"
      role="checkbox"
      aria-checked={mixed ? "mixed" : on}
      aria-label={label}
      onClick={onClick}
      className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border outline-none transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-ring active:scale-90 motion-reduce:transition-none ${on || mixed ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary"}`}
    >
      {mixed ? (
        <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={2.5} aria-hidden />
      ) : (
        <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.5} aria-hidden className={`transition-opacity duration-150 ${on ? "opacity-100" : "opacity-0"}`} />
      )}
    </button>
  );

  const rowAll = (r: number) => grid[r].every(Boolean);
  const rowSome = (r: number) => grid[r].some(Boolean);
  const colAll = (c: number) => grid.every((row) => row[c]);
  const colSome = (c: number) => grid.some((row) => row[c]);

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-[10px] border border-border bg-card p-4 @xl:p-6">
          <p className="text-sm font-medium break-words">Notification channels</p>
          <p className="mt-0.5 text-xs text-muted-foreground break-words">Choose where each kind of alert goes.</p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="min-w-0 flex-1" />
              {COLS.map((c, ci) => (
                <span key={c} className="flex w-11 flex-col items-center gap-1 @xl:w-12">
                  <span className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{c}</span>
                  {cell(colAll(ci), !colAll(ci) && colSome(ci), `Toggle all ${c}`, () => setCol(ci, !colAll(ci)))}
                </span>
              ))}
            </div>
            {ROWS.map((r, ri) => (
              <div key={r} className="flex flex-col gap-2 rounded-lg border border-border bg-secondary px-2 py-2 @xl:flex-row @xl:items-center @xl:gap-2 @xl:bg-background @xl:py-1.5">
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  {cell(rowAll(ri), !rowAll(ri) && rowSome(ri), `Toggle all ${r}`, () => setRow(ri, !rowAll(ri)))}
                  <span className="text-sm break-words">{r}</span>
                </span>
                <span className="flex justify-end gap-2 @xl:justify-start">
                  {COLS.map((c, ci) => (
                    <span key={c} className="flex w-11 justify-center @xl:w-12">
                      {cell(grid[ri][ci], false, `${r} by ${c}`, () => setCell(ri, ci, !grid[ri][ci]))}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
            {grid.flat().filter(Boolean).length} of {ROWS.length * COLS.length} channels on · saved automatically
          </p>
        </div>
      </div>
    </section>
  );
}
