"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryPetDoc {
  id: string;
  /** Document name, for example Pet passport. */
  label: string;
  /** Whether the operator has it on file. */
  received: boolean;
}

export interface FerryPetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Where pets travel, text from the operator, for example Kennels on deck 3. */
  where: string;
  /** Most pets on a booking. Defaults to 2. */
  maxPets?: number;
  /** Fee for each pet. Zero reads No fee. */
  fee: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Documents the operator asks for, with their status. */
  docs: FerryPetDoc[];
  /** Initial pets. Defaults to 1. */
  defaultPets?: number;
  /** Called with the pet count. */
  onPetsChange?: (pets: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A pet on board row, with a pet count and the documents on file. A stepper from none to the most allowed, the fee for the pets, the place text and a list of documents with Received or Missing in words and a mark. The operator's list and status are props, it checks no document itself. */
const FerryPetRow = React.forwardRef<HTMLDivElement, FerryPetRowProps>(({ where, maxPets = 2, fee, currency = "$", docs, defaultPets = 1, onPetsChange, className, ...props }, ref) => {
  const [p, setP] = useCount(undefined, defaultPets, 0, maxPets, onPetsChange);
  const missing = docs.filter((d) => !d.received).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", p > 0 && missing > 0 ? "border-dashed border-warning" : "border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2"><p className="min-w-0 text-sm font-semibold text-foreground">Pets<span className="block break-words text-xs font-normal text-muted-foreground">{where}, {fee === 0 ? "no fee" : `${money(fee, currency)} each`}</span></p><div className="flex items-center gap-2"><button type="button" aria-label="Fewer pets" disabled={p <= 0} onClick={() => setP(p - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[2rem] text-center text-sm font-semibold text-foreground">{p}</span><button type="button" aria-label="More pets" disabled={p >= maxPets} onClick={() => setP(p + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div></div>
      {p > 0 && <ul className="mt-2 flex flex-col gap-1">{docs.map((d) => <li key={d.id} className="flex items-center justify-between gap-2 text-xs"><span className="min-w-0 break-words text-foreground">{d.label}</span><span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground">{d.received && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{d.received ? "Received" : "Missing"}</span></li>)}</ul>}
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{p === 0 ? "No pets" : `${p} ${p === 1 ? "pet" : "pets"}, ${money(p * fee, currency)}${missing > 0 ? `, ${missing} ${missing === 1 ? "document" : "documents"} missing` : ", all documents received"}`}</p>
    </div>
  );
});
FerryPetRow.displayName = "FerryPetRow";

export { FerryPetRow };
