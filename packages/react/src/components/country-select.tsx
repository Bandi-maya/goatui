"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, SearchIcon, ChevronDownIcon } from "../lib/select-shared";

export interface CountryOption {
  /** ISO-ish key. */
  value: string;
  name: string;
  dial: string;
  /** Flag emoji or short code shown before the name. */
  flag?: string;
}

export interface CountrySelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  countries?: CountryOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
}

const DEMO_COUNTRIES: CountryOption[] = [
  { value: "in", name: "India", dial: "+91", flag: "\u{1F1EE}\u{1F1F3}" },
  { value: "sg", name: "Singapore", dial: "+65", flag: "\u{1F1F8}\u{1F1EC}" },
  { value: "jp", name: "Japan", dial: "+81", flag: "\u{1F1EF}\u{1F1F5}" },
  { value: "de", name: "Germany", dial: "+49", flag: "\u{1F1E9}\u{1F1EA}" },
  { value: "gb", name: "United Kingdom", dial: "+44", flag: "\u{1F1EC}\u{1F1E7}" },
  { value: "us", name: "United States", dial: "+1", flag: "\u{1F1FA}\u{1F1F8}" },
  { value: "br", name: "Brazil", dial: "+55", flag: "\u{1F1E7}\u{1F1F7}" },
  { value: "au", name: "Australia", dial: "+61", flag: "\u{1F1E6}\u{1F1FA}" },
];

/** Searchable country listbox with flags and dial codes. Migration of gallery InputFamily CountrySelect (selector part). */
const CountrySelect = React.forwardRef<HTMLDivElement, CountrySelectProps>(
  ({ countries = DEMO_COUNTRIES, value, defaultValue, onValueChange, label = "Country / region", className, ...props }, ref) => {
    const [current, setCurrent] = useControllable(value, defaultValue ?? countries[0]?.value ?? "", onValueChange);
    const [open, setOpen] = React.useState(false);
    const [active, setActive] = React.useState(0);
    const [q, setQ] = React.useState("");
    const wrap = React.useRef<HTMLDivElement>(null);
    const id = React.useId().replace(/:/g, "");
    useOutsidePress(wrap, open, () => setOpen(false));
    const c = countries.find((x) => x.value === current) ?? countries[0];
    const list = countries
      .map((co, i) => ({ co, i }))
      .filter(({ co }) => (co.name + " " + co.dial).toLowerCase().includes(q.trim().toLowerCase()));
    const choose = (v: string) => {
      setCurrent(v);
      setOpen(false);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-[340px]", className)} {...props}>
        <div className="relative" ref={wrap}>
          <label htmlFor={`${id}-btn`} className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            {label}
          </label>
          <button
            id={`${id}-btn`}
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            onClick={() => {
              setOpen((o) => !o);
              setActive(0);
              setQ("");
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && !open) {
                e.preventDefault();
                setOpen(true);
                setActive(0);
                setQ("");
              }
              if (e.key === "Escape") setOpen(false);
            }}
            className={cn(
              "flex h-11 w-full items-center gap-2 rounded-xl border border-border bg-card px-3 text-left text-sm font-medium text-foreground",
              open && "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]",
              FOCUS_RING
            )}
          >
            <span aria-hidden>{c?.flag}</span>
            <span className="min-w-0 flex-1 break-words">{c?.name}</span>
            <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{c?.dial}</span>
            <ChevronDownIcon size={14} className="shrink-0 text-muted-foreground" />
          </button>
          {open ? (
            <div
              role="listbox"
              aria-label={label}
              className="absolute left-0 right-0 top-full z-20 mt-1.5 max-h-60 overflow-auto rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
            >
              <div className="mb-1 flex h-10 items-center gap-2 border-b border-border px-2.5 text-muted-foreground">
                <SearchIcon />
                <input
                  autoFocus
                  value={q}
                  placeholder="Search countries"
                  aria-label="Search countries"
                  onChange={(e) => {
                    setQ(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setActive((a) => Math.min(a + 1, list.length - 1));
                    }
                    if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setActive((a) => Math.max(a - 1, 0));
                    }
                    if (e.key === "Enter" && list[active]) {
                      e.preventDefault();
                      choose(list[active].co.value);
                    }
                    if (e.key === "Escape") setOpen(false);
                  }}
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              {list.length === 0 ? <div className="px-2.5 py-3 text-sm text-muted-foreground">No country matches &quot;{q}&quot;.</div> : null}
              {list.map(({ co }, i) => (
                <button
                  key={co.value}
                  type="button"
                  role="option"
                  aria-selected={co.value === current}
                  data-active={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(co.value)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2 rounded-[10px] px-2.5 text-left text-sm text-foreground",
                    i === active && "bg-muted",
                    FOCUS_RING
                  )}
                >
                  <span aria-hidden>{co.flag}</span>
                  <span className="min-w-0 flex-1 break-words">{co.name}</span>
                  <span className="text-[11px] tabular-nums text-muted-foreground">{co.dial}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);
CountrySelect.displayName = "CountrySelect";

export { CountrySelect };
