"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, SearchIcon, ChevronDownIcon, TickIcon, InitialsAvatar } from "../lib/select-shared";

export interface AssigneePerson {
  id: string;
  name: string;
  role?: string;
}

export interface AssigneeComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  people?: AssigneePerson[];
  /** Selected person id, or null for unassigned. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  label?: string;
  /** Status line under the field; pass a function for custom copy. */
  statusText?: (person: AssigneePerson | null) => string;
}

const DEMO_PEOPLE: AssigneePerson[] = [
  { id: "asha", name: "Asha Verma", role: "Design" },
  { id: "rohan", name: "Rohan Das", role: "Engineering" },
  { id: "meera", name: "Meera Iyer", role: "Product" },
  { id: "noor", name: "Noor Khan", role: "Support" },
];

/** Single-assignee combobox with avatars, search and a status line. Migration of gallery InputFamily AssigneeCombobox. */
const AssigneeCombobox = React.forwardRef<HTMLDivElement, AssigneeComboboxProps>(
  (
    {
      people = DEMO_PEOPLE,
      value,
      defaultValue = null,
      onValueChange,
      label = "Assignee",
      statusText = (p) => (p ? `${p.name} will get a notification` : "Nobody is assigned yet"),
      className,
      ...props
    },
    ref
  ) => {
    const [pick, setPick] = useControllable<string | null>(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);
    const wrap = React.useRef<HTMLDivElement>(null);
    const id = React.useId().replace(/:/g, "");
    useOutsidePress(wrap, open, () => setOpen(false));
    const list = people.map((p, i) => ({ p, i })).filter(({ p }) => p.name.toLowerCase().includes(q.toLowerCase()));
    const sel = pick !== null ? people.find((p) => p.id === pick) ?? null : null;
    const choose = (pid: string | null) => {
      setPick(pid);
      setOpen(false);
    };
    return (
      <div ref={ref} className={cn("grid w-full max-w-[340px] gap-2", className)} {...props}>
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
              setQ("");
              setActive(0);
            }}
            className={cn(
              "flex h-11 w-full items-center gap-2 rounded-xl border border-border bg-card px-3 text-left text-sm font-medium text-foreground",
              open && "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]",
              FOCUS_RING
            )}
          >
            {sel ? (
              <>
                <InitialsAvatar name={sel.name} size={24} />
                <span className="min-w-0 flex-1 break-words">{sel.name}</span>
              </>
            ) : (
              <span className="min-w-0 flex-1 text-muted-foreground">Unassigned</span>
            )}
            <ChevronDownIcon size={14} className="shrink-0 text-muted-foreground" />
          </button>
          {open ? (
            <div
              role="listbox"
              aria-label="Assign to"
              aria-activedescendant={`${id}-p-${active}`}
              className="absolute left-0 right-0 top-full z-20 mt-1.5 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
            >
              <div className="mb-1 flex h-10 items-center gap-2 border-b border-border px-2.5 text-muted-foreground">
                <SearchIcon />
                <input
                  autoFocus
                  value={q}
                  placeholder="Search people"
                  aria-label="Search people"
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
                      choose(list[active].p.id);
                    }
                    if (e.key === "Escape") setOpen(false);
                  }}
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              {list.length === 0 ? <div className="px-2.5 py-3 text-sm text-muted-foreground">No one named &quot;{q}&quot; on this team.</div> : null}
              {list.map(({ p }, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="option"
                  id={`${id}-p-${i}`}
                  aria-selected={pick === p.id}
                  data-active={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(p.id)}
                  className={cn("flex min-h-11 w-full items-center gap-2.5 rounded-[10px] px-2.5 text-left text-sm", i === active && "bg-muted", FOCUS_RING)}
                >
                  <InitialsAvatar name={p.name} size={26} />
                  <span className="min-w-0 flex-1 break-words text-foreground">
                    {p.name} {p.role ? <span className="text-xs text-muted-foreground">&middot; {p.role}</span> : null}
                  </span>
                  {pick === p.id ? (
                    <span className="text-primary">
                      <TickIcon />
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground" role="status">
          {statusText(sel)}
        </p>
      </div>
    );
  }
);
AssigneeCombobox.displayName = "AssigneeCombobox";

export { AssigneeCombobox };
