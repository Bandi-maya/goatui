"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

interface MenuState {
  isOpen: boolean;
  x: number;
  y: number;
}
const ContextMenuContext = React.createContext<{
  menuState: MenuState;
  close: () => void;
  openAt: (e: React.MouseEvent) => void;
} | null>(null);

export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

/** Migration of gallery ContextMenu (app/components/ui/context-menu). Compound right-click menu: ContextMenu + Trigger/Content/Item/Separator/Label. */
export function ContextMenu({ children, ...props }: ContextMenuProps) {
  const [menuState, setMenuState] = React.useState<MenuState>({ isOpen: false, x: 0, y: 0 });

  const openAt = (e: React.MouseEvent) => {
    e.preventDefault();
    const menuWidth = 224;
    const menuHeight = 200;
    let x = e.clientX;
    let y = e.clientY;
    if (typeof window !== "undefined") {
      if (x + menuWidth > window.innerWidth) x = window.innerWidth - menuWidth - 10;
      if (y + menuHeight > window.innerHeight) y = window.innerHeight - menuHeight - 10;
    }
    setMenuState({ isOpen: true, x, y });
  };
  const close = React.useCallback(() => setMenuState((p) => ({ ...p, isOpen: false })), []);

  React.useEffect(() => {
    if (!menuState.isOpen) return;
    const onDown = () => close();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("scroll", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("scroll", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuState.isOpen, close]);

  return (
    <ContextMenuContext.Provider value={{ menuState, close, openAt }}>
      <div onContextMenu={openAt} className="w-full" {...props}>
        {children}
      </div>
    </ContextMenuContext.Provider>
  );
}

export interface ContextMenuTriggerProps extends React.HTMLAttributes<HTMLDivElement> {}
export const ContextMenuTrigger = React.forwardRef<HTMLDivElement, ContextMenuTriggerProps>(function ContextMenuTrigger({ className, children, ...props }, ref) {
  return (
    <div ref={ref} className={cn("cursor-context-menu", className)} {...props}>
      {children}
    </div>
  );
});

export interface ContextMenuContentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onTransitionEnd"> {
  children?: React.ReactNode;
}
export const ContextMenuContent = React.forwardRef<HTMLDivElement, ContextMenuContentProps>(function ContextMenuContent({ className, children, ...props }, ref) {
  const ctx = React.useContext(ContextMenuContext);
  const reduce = useReducedMotion();
  if (!ctx) throw new Error("ContextMenuContent must be used within ContextMenu");
  const { isOpen, x, y } = ctx.menuState;
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={ref}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.12, ease: [0.32, 0.72, 0, 1] }}
          role="menu"
          tabIndex={-1}
          className={cn("fixed z-50 flex w-56 select-none flex-col gap-0.5 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl", className)}
          style={{ left: x, top: y }}
          {...props}
        >
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              const el = child as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>;
              if (typeof el.type !== "string") {
                return React.cloneElement(el, {
                  onClick: (e: React.MouseEvent) => {
                    el.props.onClick?.(e);
                    ctx.close();
                  },
                });
              }
            }
            return child;
          })}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
});

export interface ContextMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
  shortcut?: React.ReactNode;
}
export const ContextMenuItem = React.forwardRef<HTMLDivElement, ContextMenuItemProps>(function ContextMenuItem(
  { className, children, disabled = false, shortcut, onClick, ...props }, ref
) {
  return (
    <div
      ref={ref}
      role="menuitem"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !disabled) {
          e.preventDefault();
          onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
        }
      }}
      onClick={(e) => {
        if (disabled) { e.stopPropagation(); return; }
        onClick?.(e);
      }}
      className={cn(
        "flex w-full cursor-pointer select-none items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold text-foreground transition-colors",
        FOCUS_RING,
        disabled ? "cursor-not-allowed opacity-50" : "hover:bg-muted focus-visible:bg-muted",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-2">{children}</span>
      {shortcut && <span className="ml-auto select-none text-[9px] font-bold tracking-widest text-muted-foreground">{shortcut}</span>}
    </div>
  );
});

export function ContextMenuSeparator({ className }: { className?: string }) {
  return <div role="separator" className={cn("my-1 h-px bg-border", className)} />;
}

export interface ContextMenuLabelProps extends React.HTMLAttributes<HTMLDivElement> {}
export function ContextMenuLabel({ className, children, ...props }: ContextMenuLabelProps) {
  return (
    <div className={cn("select-none px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground", className)} {...props}>
      {children}
    </div>
  );
}
