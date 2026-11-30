"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HeroCommand {
  group: string;
  label: string;
  hint?: string;
}

export interface CommandPaletteHeroProps extends Omit<React.ComponentPropsWithoutRef<"section">, "onChange"> {
  eyebrow?: string;
  headline?: string;
  sub?: string;
  commands?: HeroCommand[];
  onRun?: (label: string) => void;
}

const DEFAULT_CMDS: HeroCommand[] = [
  { group: "Components", label: "Copy Button family", hint: "B" },
  { group: "Components", label: "Copy Hero family", hint: "H" },
  { group: "Components", label: "Copy Toast family", hint: "T" },
  { group: "Actions", label: "Regenerate the catalog" },
  { group: "Actions", label: "Toggle dark mode" },
  { group: "Actions", label: "Open the docs" },
];

function HeroKbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-md border border-b-2 border-border bg-background px-1.5 font-mono text-[0.68rem] font-semibold leading-none text-muted-foreground">
      {children}
    </kbd>
  );
}

/** Keyboard-first hero with a live command palette panel. */
const CommandPaletteHero = React.forwardRef<HTMLElement, CommandPaletteHeroProps>(
  (
    {
      eyebrow = "Keyboard first",
      headline = "Every component, one shortcut away",
      sub = "Open the palette, type two letters, press enter. The piece lands in your project themed by your tokens.",
      commands = DEFAULT_CMDS,
      onRun,
      className,
      ...props
    },
    ref
  ) => {
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);
    const [ran, setRan] = React.useState<string | null>(null);

    const results = React.useMemo(() => {
      const needle = q.trim().toLowerCase();
      setActive(0);
      if (!needle) return commands;
      return commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(needle));
    }, [q, commands]);

    const run = (cmd: HeroCommand | undefined) => {
      if (!cmd) return;
      setRan(cmd.label);
      onRun?.(cmd.label);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((v) => Math.min(results.length - 1, v + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((v) => Math.max(0, v - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        run(results[active]);
      } else if (e.key === "Escape") {
        setQ("");
        setRan(null);
      }
    };

    let lastGroup = "";
    return (
      <section
        ref={ref}
        aria-label="Command palette hero"
        className={cn("relative overflow-hidden rounded-[10px] border border-border bg-background px-6 pb-8 pt-12", className)}
        {...props}
      >
        <div className="max-w-[620px]">
          <p className="m-0 mb-3 animate-[goat-hb-rise_0.5s_ease_both] text-[0.72rem] font-bold uppercase tracking-[0.08em] text-muted-foreground motion-reduce:animate-none">
            {eyebrow}
          </p>
          <h1 className="m-0 animate-[goat-hb-rise_0.5s_ease_0.06s_both] text-[clamp(1.7rem,4.5vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-foreground motion-reduce:animate-none">
            {headline}
          </h1>
          <p className="m-0 mt-3.5 max-w-[52ch] animate-[goat-hb-rise_0.5s_ease_0.12s_both] text-[0.94rem] leading-[1.55] text-muted-foreground motion-reduce:animate-none">
            {sub}
          </p>
        </div>

        <div className="mt-7 max-w-[620px] animate-[goat-hb-rise_0.5s_ease_0.18s_both] overflow-hidden rounded-[10px] border border-border bg-card shadow-[0_12px_32px_hsl(var(--foreground)/0.08)] motion-reduce:animate-none">
          <div className="flex min-h-12 items-center gap-2.5 border-b border-border px-3.5 text-muted-foreground">
            <svg className="shrink-0" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              className="min-h-11 min-w-0 flex-1 border-0 bg-transparent text-[0.9rem] text-foreground outline-none placeholder:text-muted-foreground"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Type a command or search components"
              aria-label="Command palette search"
            />
            <HeroKbd>esc</HeroKbd>
          </div>

          <div className="max-h-[260px] overflow-y-auto p-2" role="listbox" aria-label="Commands">
            {results.map((cmd, i) => {
              const showGroup = cmd.group !== lastGroup;
              lastGroup = cmd.group;
              return (
                <React.Fragment key={cmd.label}>
                  {showGroup && (
                    <p className="mx-2 mb-1 mt-2 text-[0.66rem] font-bold uppercase tracking-[0.07em] text-muted-foreground">{cmd.group}</p>
                  )}
                  <button
                    type="button"
                    role="option"
                    aria-selected={active === i}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-2.5 rounded-lg border-0 bg-transparent px-2.5 py-2 text-left transition-colors duration-100",
                      active === i && "bg-secondary"
                    )}
                    onPointerEnter={() => setActive(i)}
                    onClick={() => run(cmd)}
                  >
                    <span
                      className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md border border-border bg-background font-mono text-[0.72rem] font-bold leading-none text-foreground"
                      aria-hidden="true"
                    >
                      {cmd.label.charAt(0)}
                    </span>
                    <span className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-[0.85rem] font-medium text-foreground">
                      {cmd.label}
                    </span>
                    {cmd.hint && <HeroKbd>{cmd.hint}</HeroKbd>}
                  </button>
                </React.Fragment>
              );
            })}
            {results.length === 0 && (
              <p className="m-0 px-2.5 py-5 text-center text-[0.8rem] text-muted-foreground">No commands match &quot;{q}&quot;.</p>
            )}
          </div>

          <div className="flex min-h-10 items-center gap-3.5 border-t border-border px-3.5">
            <span className="inline-flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
              <HeroKbd>↑↓</HeroKbd> navigate
            </span>
            <span className="inline-flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
              <HeroKbd>↵</HeroKbd> run
            </span>
            <span className="ml-auto text-[0.72rem] font-semibold text-primary" aria-live="polite">
              {ran ? `Ran: ${ran}` : ""}
            </span>
          </div>
        </div>
      </section>
    );
  }
);
CommandPaletteHero.displayName = "CommandPaletteHero";

export { CommandPaletteHero };
