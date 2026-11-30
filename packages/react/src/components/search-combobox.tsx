"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ListPanel, Highlight } from "../lib/listbox";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, SearchIcon, ChevronDownIcon, TickIcon } from "../lib/select-shared";

export interface SearchComboboxOption {
  value: string;
  label: string;
  sub?: string;
}

export interface SearchComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: SearchComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

const DEMO_OPTIONS: SearchComboboxOption[] = [
  { value: "next", label: "Next.js", sub: "React framework" },
  { value: "remix", label: "Remix", sub: "Web-std framework" },
  { value: "astro", label: "Astro", sub: "Content sites" },
  { value: "sveltekit", label: "SvelteKit", sub: "Svelte framework" },
  { value: "nuxt", label: "Nuxt", sub: "Vue framework" },
];

/** Type-to-filter combobox with match highlighting and a tick on the selection. Migration of gallery ComboboxFamily SearchCombobox. */
const SearchCombobox = React.forwardRef<HTMLDivElement, SearchComboboxProps>(
  (
    { options = DEMO_OPTIONS, value, defaultValue, onValueChange, label = "Framework", placeholder = "Search frameworks", className, ...props },
    ref
  ) => {
    const [current, setCurrent] = useControllable(value, defaultValue ?? "", onValueChange);
    const [open, setOpen] = React.useState(false);
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);
    const root = React.useRef<HTMLDivElement>(null);
    const input = React.useRef<HTMLInputElement>(null);
    const id = React.useId().replace(/:/g, "");
    useOutsidePress(root, open, () => setOpen(false));
    const list = React.useMemo(() => {
      const n = q.trim().toLowerCase();
      return n ? options.filter((o) => o.label.toLowerCase().includes(n)) : options;
    }, [options, q]);
    const selected = options.find((o) => o.value === current) ?? null;
    const pick = (it: SearchComboboxOption) => {
      setCurrent(it.value);
      setQ("");
      setOpen(false);
    };
    const shown = open ? q : selected?.label ?? "";
    return (
      <div ref={ref} className={cn("relative flex w-full max-w-[340px] flex-col gap-1.5", className)} {...props}>
        <div ref={root} className="contents">
          <label className="text-xs font-semibold text-muted-foreground" htmlFor={id}>
            {label}
          </label>
          <div
            data-open={open}
            className={cn(
              "flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-3",
              open && "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]"
            )}
          >
            <SearchIcon size={16} className="shrink-0 text-muted-foreground" />
            <input
              id={id}
              ref={input}
              role="combobox"
              aria-expanded={open}
              aria-autocomplete="list"
              autoComplete="off"
              placeholder={placeholder}
              value={shown}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setOpen(true);
                  setActive((a) => Math.min(a + 1, list.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                } else if (e.key === "Enter" && open && list[active]) {
                  e.preventDefault();
                  pick(list[active]);
                } else if (e.key === "Escape") setOpen(false);
              }}
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="button"
              aria-label="Toggle list"
              tabIndex={-1}
              onClick={() => {
                setOpen(!open);
                input.current?.focus();
              }}
              className={cn("grid place-items-center rounded-md text-muted-foreground", FOCUS_RING)}
            >
              <ChevronDownIcon size={16} />
            </button>
          </div>
          <ListPanel open={open} id={`${id}-list`}>
            {list.length === 0 ? <div className="px-2.5 py-3.5 text-center text-[13px] text-muted-foreground">No match for &quot;{q}&quot;</div> : null}
            {list.map((it, i) => (
              <div
                key={it.value}
                role="option"
                aria-selected={current === it.value}
                data-active={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(it)}
                className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-sm", i === active && "bg-muted")}
              >
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn("break-words font-medium", current === it.value && "font-semibold")}>
                    <Highlight text={it.label} q={q} />
                  </span>
                  {it.sub ? <span className="text-xs text-muted-foreground">{it.sub}</span> : null}
                </span>
                {current === it.value ? (
                  <span className="ml-auto text-primary">
                    <TickIcon />
                  </span>
                ) : null}
              </div>
            ))}
          </ListPanel>
        </div>
      </div>
    );
  }
);
SearchCombobox.displayName = "SearchCombobox";

export { SearchCombobox };
