"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Input } from "./input";
import { Label } from "./label";

export interface AddressBlockProps extends React.HTMLAttributes<HTMLFieldSetElement> {
  title?: string;
  description?: string;
  namePrefix?: string; // input name prefix, defaults to "address"
}

const AddressBlock = React.forwardRef<HTMLFieldSetElement, AddressBlockProps>(
  ({ className, title = "Delivery address", description, namePrefix = "address", ...props }, ref) => {
    const id = React.useId();
    const field = (name: string) => `${id}-${name}`;
    return (
      <fieldset
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-4 shadow-sm sm:p-5", className)}
        {...props}
      >
        <legend className="px-1 text-sm font-bold tracking-tight text-foreground">{title}</legend>
        {description && <p className="mt-1 px-1 text-xs text-muted-foreground">{description}</p>}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor={field("name")}>Full name</Label>
            <Input id={field("name")} name={`${namePrefix}[name]`} autoComplete="name" placeholder="Asha Rao" className="mt-1" />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor={field("line1")}>Street address</Label>
            <Input id={field("line1")} name={`${namePrefix}[line1]`} autoComplete="address-line1" placeholder="14, Mosque Road" className="mt-1" />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor={field("line2")}>
              Flat, floor, landmark <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input id={field("line2")} name={`${namePrefix}[line2]`} autoComplete="address-line2" placeholder="3rd floor, near the park" className="mt-1" />
          </div>
          <div>
            <Label htmlFor={field("city")}>City</Label>
            <Input id={field("city")} name={`${namePrefix}[city]`} autoComplete="address-level2" placeholder="Bengaluru" className="mt-1" />
          </div>
          <div>
            <Label htmlFor={field("region")}>State</Label>
            <Input id={field("region")} name={`${namePrefix}[region]`} autoComplete="address-level1" placeholder="Karnataka" className="mt-1" />
          </div>
          <div>
            <Label htmlFor={field("postal")}>PIN code</Label>
            <Input id={field("postal")} name={`${namePrefix}[postal]`} autoComplete="postal-code" inputMode="numeric" placeholder="560001" className="mt-1" />
          </div>
          <div>
            <Label htmlFor={field("country")}>Country</Label>
            <Input id={field("country")} name={`${namePrefix}[country]`} autoComplete="country-name" defaultValue="India" className="mt-1" />
          </div>
        </div>
      </fieldset>
    );
  }
);
AddressBlock.displayName = "AddressBlock";

export { AddressBlock };
