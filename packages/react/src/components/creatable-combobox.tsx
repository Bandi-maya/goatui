"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ListPanel, norm } from "../lib/listbox";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, TickIcon, PlusIcon } from "../lib/select-shared";

export interface CreatableComboboxOption {
  value: string;
  label: string;
}

export interface CreatableComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: CreatableComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the new option when the user creates one. */
  onCreate?: (option: CreatableComboboxOption) => void;
  label?: string;
  placeholder?: string;
}

const DEMO_OPTIONS: CreatableComboboxOption[] = [
  { value: "bug", label: "bug" },
  { value: "docs", label: "docs" },
  { value: "perf", label: "performance" },
  { value: "a11y", label: "accessibility" },
];

/** Combobox that offers to create a new option when nothing matches. Migration of gallery ComboboxFamily CreatableCombobox. */
const CreatableCombobox = React.forwardRef<HTMLDivElement, CreatableComboboxProps>(
  (
    {
      options: optionsProp = DEMO_OPTIONS,
      value,
      defaultValue = "docs",
      onValueChange,
      onCreate,
      label = "Label",
      placeholder = "Pick or type a label",
      className,
      ...props
    },
    ref
  ) => {
    const [items, setItems] = React.useState<CreatableComboboxOption[]>(optionsProp);
    const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);
    const root = React.useRef<HTMLDivElement>(null);
    const id = React.useId().replace(/:/g, "");
    useOutsidePress(root, open, () => setOpen(false));
    const list = React.useMemo(() => {
      const n = q.trim().toLowerCase();
      return n ? items.filter((o) => o.label.toLowerCase().includes(n)) : items;
    }, [items, q]);
    const exact = items.some((i) => norm(i.label) === norm(q));
    const canCreate = q.trim().length > 0 && !exact;
    const rows = list.length + (canCreate ? 1 : 0);
    const create = () => {
      const labelText = q.trim();
      const it = { value: labelText.toLowerCase().replace(/\s+/g, "-"), label: labelText };
      setItems((xs) => [...xs, it]);
      setCurrent(it.value);
      onCreate?.(it);
      setQ("");
      setOpen(false);
    };
    const choose = (v: string) => {
      setCurrent(v);
      setQ("");
      setOpen(false);
    };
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
            <input
              id={id}
              role="combobox"
              aria-expanded={open}
              autoComplete="off"
              placeholder={placeholder}
              value={open ? q : items.find((i) => i.value === current)?.label ?? ""}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((a) => Math.min(a + 1, rows - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  if (list[active]) choose(list[active].value);
                  else if (canCreate) create();
                } else if (e.key === "Escape") setOpen(false);
              }}
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
          <ListPanel open={open} id={`${id}-list`}>
            {list.map((it, i) => (
              <div
                key={it.value}
                role="option"
                aria-selected={it.value === current}
                data-active={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(it.value)}
                className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-sm", i === active && "bg-muted")}
              >
                <span className={cn("min-w-0 flex-1 break-words font-medium", it.value === current && "font-semibold")}>{it.label}</span>
                {it.value === current ? (
                  <span className="ml-auto text-primary">
                    <TickIcon />
                  </span>
                ) : null}
              </div>
            ))}
            {canCreate ? (
              <div
                role="option"
                aria-selected={false}
                data-active={active === list.length}
                onMouseEnter={() => setActive(list.length)}
                onClick={create}
                className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-sm", active === list.length && "bg-muted")}
              >
                <PlusIcon />
                <span className="break-words font-medium">Create &quot;{q.trim()}&quot;</span>
              </div>
            ) : null}
          </ListPanel>
        </div>
      </div>
    );
  }
);
CreatableCombobox.displayName = "CreatableCombobox";

export { CreatableCombobox };
