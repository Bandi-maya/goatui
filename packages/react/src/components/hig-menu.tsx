"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KineticCommand {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
}

export interface KineticCommandPaletteProps extends React.ComponentPropsWithoutRef<"div"> {
  commands?: KineticCommand[];
  onPick?: (id: string) => void;
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS = {
  doc: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12Z" />
      <path d="M14 3.5V8h4.5" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M15.5 5.5v-1a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" transform="translate(1 1)" />
    </svg>
  ),
  theme: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none" opacity=".85" />
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M10 8.5l6 3.5-6 3.5Z" fill="currentColor" stroke="none" />
    </svg>
  ),
  share: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M12 15V4M8 7.5L12 4l4 3.5" />
      <path d="M5 12.5v6a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-6" />
    </svg>
  ),
};

const DEFAULT_CMDS: KineticCommand[] = [
  { id: "new", group: "Create", label: "New component", hint: "N", icon: ICONS.doc },
  { id: "dup", group: "Create", label: "Duplicate current variant", hint: "D", icon: ICONS.copy },
  { id: "theme", group: "View", label: "Toggle light and dark", hint: "T", icon: ICONS.theme },
  { id: "replay", group: "View", label: "Replay entrance animation", hint: "R", icon: ICONS.play },
  { id: "share", group: "Share", label: "Copy preview link", hint: "S", icon: ICONS.share },
];

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="flex-none rounded border border-border bg-secondary px-[5px] py-px font-mono text-[10px] font-semibold text-muted-foreground">{children}</kbd>
  );
}

/** Command palette with kinetic row selection, group headers and a slow sheen. */
const KineticCommandPalette = React.forwardRef<HTMLDivElement, KineticCommandPaletteProps>(
  ({ commands = DEFAULT_CMDS, onPick, className, ...props }, ref) => {
    const [query, setQuery] = React.useState("");
    const [sel, setSel] = React.useState(0);
    const [picked, setPicked] = React.useState<string | null>(null);
    const listRef = React.useRef<HTMLDivElement | null>(null);
    const q = query.trim().toLowerCase();
    const rows = React.useMemo(
      () => commands.filter((c) => !q || c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)),
      [commands, q]
    );
    const type = (v: string) => {
      setQuery(v);
      setSel(0);
    };
    React.useEffect(() => {
      const el = listRef.current?.querySelector('[data-sel="true"]');
      el?.scrollIntoView({ block: "nearest" });
    }, [sel]);
    const pick = (c: KineticCommand) => {
      setPicked(c.id);
      onPick?.(c.id);
      setTimeout(() => setPicked(null), 1400);
    };
    const key = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowDown") {
        setSel((s) => Math.min(rows.length - 1, s + 1));
        e.preventDefault();
      }
      if (e.key === "ArrowUp") {
        setSel((s) => Math.max(0, s - 1));
        e.preventDefault();
      }
      if (e.key === "Enter" && rows[sel]) {
        pick(rows[sel]);
        e.preventDefault();
      }
      if (e.key === "Escape") {
        type("");
        e.preventDefault();
      }
    };
    return (
      <div
        ref={ref}
        role="dialog"
        aria-label="Command palette"
        className={cn(
          "relative mx-auto w-full max-w-[380px] min-w-0 overflow-hidden rounded-[10px] border border-border bg-popover shadow-[0_24px_48px_-12px_rgba(0,0,0,0.16),0_2px_8px_rgba(23,35,53,0.08)] dark:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)]",
          className
        )}
        {...props}
      >
        <span
          className="pointer-events-none absolute inset-0 animate-[goat-hme-sheen_7s_cubic-bezier(0.23,1,0.32,1)_infinite] motion-reduce:animate-none"
          style={{ background: "rgba(255,255,255,0.08)", transform: "translateX(-130%)" }}
          aria-hidden="true"
        />
        <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none text-muted-foreground" {...stroke} aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4.5 4.5" />
          </svg>
          <input
            className="min-w-0 flex-1 border-0 bg-transparent text-[13.5px] text-foreground outline-none placeholder:text-muted-foreground"
            value={query}
            placeholder="Type a command or search"
            aria-label="Search commands"
            aria-activedescendant={rows[sel] ? `hme-${rows[sel].id}` : undefined}
            role="combobox"
            aria-expanded="true"
            aria-controls="hme-list"
            onChange={(e) => type(e.target.value)}
            onKeyDown={key}
          />
          <Kbd>esc</Kbd>
        </div>
        <div ref={listRef} className="max-h-[216px] overflow-y-auto p-1.5 [scrollbar-width:thin]" id="hme-list" role="listbox" aria-label="Commands">
          {rows.length === 0 && <p className="mx-2.5 my-[18px] text-center text-[12.5px] text-muted-foreground">No commands match &ldquo;{query}&rdquo;.</p>}
          {rows.map((c, i) => {
            const head = i === 0 || rows[i - 1].group !== c.group ? c.group : null;
            return (
              <div key={c.id}>
                {head && <div className="px-2.5 pb-[3px] pt-2 text-[10.5px] font-bold uppercase tracking-[0.09em] text-muted-foreground">{head}</div>}
                <button
                  type="button"
                  id={`hme-${c.id}`}
                  role="option"
                  aria-selected={i === sel}
                  data-sel={i === sel}
                  className={cn(
                    "flex min-h-[38px] w-full items-center gap-[9px] rounded-md bg-transparent px-2.5 py-2 text-left text-[13px] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                    picked === c.id ? "text-success" : "text-foreground",
                    i === sel && "bg-secondary"
                  )}
                  onPointerEnter={() => setSel(i)}
                  onClick={() => pick(c)}
                >
                  <span
                    className={cn(
                      "grid h-4 w-4 flex-none place-items-center [&_svg]:h-4 [&_svg]:w-4",
                      picked === c.id ? "text-success" : i === sel ? "text-primary" : "text-muted-foreground"
                    )}
                    aria-hidden="true"
                  >
                    {picked === c.id ? (
                      <svg viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    ) : (
                      c.icon
                    )}
                  </span>
                  <span className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap">{c.label}</span>
                  {c.hint && <Kbd>{c.hint}</Kbd>}
                </button>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3.5 border-t border-border px-3 py-2 text-[10.5px] text-muted-foreground">
          <span className="flex items-center gap-[5px]">
            <Kbd>↑↓</Kbd> move
          </span>
          <span className="flex items-center gap-[5px]">
            <Kbd>↵</Kbd> run
          </span>
          <span className="flex items-center gap-[5px]">
            <Kbd>esc</Kbd> clear
          </span>
        </div>
      </div>
    );
  }
);
KineticCommandPalette.displayName = "KineticCommandPalette";

export { KineticCommandPalette };
