"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, PlusIcon, TrashIcon } from "../lib/icons";

export interface TaxId {
  id: string;
  country: string;
  label: string;
  value: string;
  isDefault?: boolean;
}

export interface TaxIdCardProps extends React.HTMLAttributes<HTMLDivElement> {
  taxIds?: TaxId[];
  onAdd?: (entry: Omit<TaxId, "id">) => void;
  onRemove?: (id: TaxId["id"]) => void;
  onSetDefault?: (id: TaxId["id"]) => void;
}

const DEFAULT_IDS: TaxId[] = [
  { id: "t-1", country: "India", label: "GSTIN", value: "29ABCDE1234F1Z5", isDefault: true },
  { id: "t-2", country: "United Kingdom", label: "VAT", value: "GB123456789" },
];

function looksValid(label: string, value: string) {
  const v = value.trim();
  if (v.length < 5) return false;
  if (label === "GSTIN") return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v);
  if (label === "VAT") return /^[A-Z]{2}[0-9A-Z]{8,12}$/.test(v);
  return true;
}

const TaxIdCard = React.forwardRef<HTMLDivElement, TaxIdCardProps>(
  ({ className, taxIds = DEFAULT_IDS, onAdd, onRemove, onSetDefault, ...props }, ref) => {
    const [country, setCountry] = React.useState("");
    const [label, setLabel] = React.useState("");
    const [value, setValue] = React.useState("");
    const [error, setError] = React.useState<string | null>(null);

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!country.trim() || !label.trim()) {
        setError("Country and ID type are required.");
        return;
      }
      if (!looksValid(label, value)) {
        setError(`That does not look like a valid ${label} number.`);
        return;
      }
      setError(null);
      onAdd?.({ country: country.trim(), label: label.trim(), value: value.trim() });
      setCountry("");
      setLabel("");
      setValue("");
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="font-serif text-lg text-foreground">Tax IDs</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Tax IDs appear on every invoice and decide how tax is calculated.
        </p>
        <ul className="mt-3 space-y-2">
          {taxIds.map((t) => (
            <li key={t.id} className="flex items-center gap-3 rounded-md border border-border p-2.5">
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-foreground">
                  {t.country} <span className="text-muted-foreground">· {t.label}</span>
                </span>
                <span className="block font-mono text-[11px] text-muted-foreground">{t.value}</span>
              </span>
              {t.isDefault ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                  <CheckIcon className="h-3 w-3" aria-hidden />
                  Default
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onSetDefault?.(t.id)}
                  className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Make default
                </button>
              )}
              <button
                type="button"
                onClick={() => onRemove?.(t.id)}
                aria-label={`Remove ${t.label} ${t.value}`}
                className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <TrashIcon className="h-3.5 w-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} className="mt-3 space-y-2 border-t border-dashed border-border pt-3">
          <div className="grid grid-cols-2 gap-2">
            <input
              aria-label="Country"
              placeholder="Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
            />
            <input
              aria-label="ID type"
              placeholder="Type (GSTIN, VAT, EIN)"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex gap-2">
            <input
              aria-label="Tax ID number"
              placeholder="ID number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="min-w-0 flex-1 rounded-md border border-border bg-background px-2 py-1.5 font-mono text-xs text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <PlusIcon className="h-3.5 w-3.5" aria-hidden />
              Add
            </button>
          </div>
          {error ? (
            <p role="alert" className="text-[11px] text-destructive">
              {error}
            </p>
          ) : null}
        </form>
      </div>
    );
  }
);
TaxIdCard.displayName = "TaxIdCard";

export { TaxIdCard };
