"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "./icons";
import { useOutsidePress } from "./use-dismiss";
import type { MegaLink, MegaMenuEntry } from "../components/mega-types";

export interface MegaShellProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  brand?: React.ReactNode;
  menus: readonly MegaMenuEntry[];
  /** Controlled open menu id, or null for closed. */
  openId?: string | null;
  onOpenChange?: (id: string | null) => void;
  onLinkSelect?: (link: MegaLink, menu: MegaMenuEntry) => void;
  /** Open on pointer hover as well as on press. */
  openOnHover?: boolean;
  /** Animate the panel size and crossfade content when switching menus. */
  morph?: boolean;
  panelClassName?: string;
  renderPanel: (menu: MegaMenuEntry, ctx: { select: (link: MegaLink) => void }) => React.ReactNode;
}

/** Internal: trigger bar plus an animated panel shared by the MegaMenu components. */
export const MegaShell = React.forwardRef<HTMLElement, MegaShellProps>(
  ({ brand, menus, openId, onOpenChange, onLinkSelect, openOnHover = true, morph = false, panelClassName, renderPanel, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const uid = React.useId();
    const root = React.useRef<HTMLElement | null>(null);
    const [inner, setInner] = React.useState<string | null>(null);
    const open = openId !== undefined ? openId : inner;
    const set = React.useCallback((id: string | null) => {
      if (openId === undefined) setInner(id);
      onOpenChange?.(id);
    }, [openId, onOpenChange]);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const hover = (id: string | null, delay: number) => {
      if (!openOnHover) return;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => set(id), delay);
    };
    React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
    useOutsidePress(root, open !== null, () => set(null));
    const menu = menus.find((m) => m.id === open);
    const body = React.useRef<HTMLDivElement>(null);
    const [h, setH] = React.useState<number | "auto">("auto");
    React.useEffect(() => {
      if (!morph || !body.current || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(() => setH(body.current?.offsetHeight ?? "auto"));
      ro.observe(body.current);
      return () => ro.disconnect();
    }, [morph, menu?.id]);
    const select = (link: MegaLink) => {
      if (menu) onLinkSelect?.(link, menu);
      set(null);
    };
    return (
      <nav
        ref={(el) => {
          root.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        }}
        aria-label="Primary"
        className={cn("relative", className)}
        onKeyDown={(e) => { if (e.key === "Escape" && open) { set(null); root.current?.querySelector<HTMLElement>(`[data-mega-trigger="${open}"]`)?.focus(); } }}
        onMouseLeave={() => hover(null, 160)}
        {...props}
      >
        <div className="flex h-14 items-center gap-2 border-b border-border bg-background px-3">
          {brand && <span className="mr-2 font-semibold text-foreground">{brand}</span>}
          <ul className="flex items-center gap-0.5 overflow-x-auto">
            {menus.map((m) => (
              <li key={m.id} className="shrink-0">
                <button
                  type="button"
                  data-mega-trigger={m.id}
                  aria-expanded={open === m.id}
                  aria-controls={`${uid}-panel`}
                  onClick={() => set(open === m.id ? null : m.id)}
                  onMouseEnter={() => hover(m.id, 80)}
                  onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); set(m.id); } }}
                  className={cn("flex h-11 items-center gap-1 rounded-md px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", open === m.id ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {m.label}
                  <ChevronDownIcon className={cn("h-3.5 w-3.5 transition-transform duration-200", open === m.id && "rotate-180")} />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div
              id={`${uid}-panel`}
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, height: morph ? h : "auto" }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: [0.32, 0.72, 0, 1] }}
              onMouseEnter={() => hover(menu.id, 0)}
              className={cn("absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-md border border-border bg-card shadow-lg", panelClassName)}
            >
              <div ref={body}>
                {morph ? (
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div key={menu.id} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.15 }}>
                      {renderPanel(menu, { select })}
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  renderPanel(menu, { select })
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    );
  }
);
MegaShell.displayName = "MegaShell";
