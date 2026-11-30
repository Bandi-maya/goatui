"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticRxEye {
  id: string;
  /** Eye as written, for example Right. */
  eye: string;
  /** Sphere as written, for example -2.25. */
  sphere: string;
  /** Cylinder as written. */
  cylinder?: string;
  /** Axis as written. */
  axis?: string;
  /** Add power as written. */
  add?: string;
}

export interface OpticRxRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** One entry per eye. */
  eyes: OpticRxEye[];
  /** Date the prescription was issued, as written. */
  issuedOn?: string;
}

/** A prescription strength row. A small table with one line per eye and the columns Sphere, Cylinder, Axis and Add, a dash for a value that is not on the prescription, and the issue date. The values are written as given and nothing is read into them. */
const OpticRxRow = React.forwardRef<HTMLDivElement, OpticRxRowProps>(({ eyes, issuedOn, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <table className="w-full text-left text-sm text-foreground">
      <caption className="sr-only">Prescription strength</caption>
      <thead><tr className="text-xs text-muted-foreground"><th scope="col" className="pb-1 font-normal">Eye</th><th scope="col" className="pb-1 font-normal">Sphere</th><th scope="col" className="pb-1 font-normal">Cylinder</th><th scope="col" className="pb-1 font-normal">Axis</th><th scope="col" className="pb-1 font-normal">Add</th></tr></thead>
      <tbody>{eyes.map((e) => (<tr key={e.id} className="border-t border-border"><th scope="row" className="py-1 pr-2 font-semibold">{e.eye}</th><td className="py-1">{e.sphere}</td><td className="py-1">{e.cylinder ?? "-"}</td><td className="py-1">{e.axis ?? "-"}</td><td className="py-1">{e.add ?? "-"}</td></tr>))}</tbody>
    </table>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{issuedOn ? `Issued ${issuedOn}` : "Issue date not given"}</p>
  </div>
));
OpticRxRow.displayName = "OpticRxRow";

export { OpticRxRow };
