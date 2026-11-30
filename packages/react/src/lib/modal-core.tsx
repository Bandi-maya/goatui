"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "./utils";
import { XIcon } from "./icons";

export type ModalPlacement = "center" | "bottom" | "right" | "left" | "top";

export type ModalAppearance = "default" | "glass" | "brutalist" | "gradient" | "cinema" | "ios";

export const appearanceClass: Record<ModalAppearance, string> = {
  default: "",
  glass: "border-white/20 bg-card/60 backdrop-blur-2xl",
  brutalist: "rounded-none border-2 border-foreground shadow-[6px_6px_0_0] shadow-foreground",
  gradient: " bg-primary/20",
  cinema: "border-transparent bg-foreground text-background",
  ios: "max-w-xs rounded-3xl text-center",
};

export interface ModalShellProps {
  /** Visual style. All styles use theme tokens, so they follow the active theme. */
  appearance?: ModalAppearance;
  /** Fill the viewport (center placement only). */
  fullScreen?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  placement?: ModalPlacement;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Visually hide the title but keep it for screen readers. */
  hideTitle?: boolean;
  /** Show the corner close button. */
  showClose?: boolean;
  /** Block closing by outside press and Escape (for confirm flows in progress). */
  locked?: boolean;
  role?: "dialog" | "alertdialog";
  className?: string;
  children: React.ReactNode;
}

const base = "fixed z-50 flex flex-col border border-border bg-card text-card-foreground shadow-xl outline-none";

const placeClass: Record<ModalPlacement, string> = {
  center: "left-1/2 top-1/2 w-[calc(100%-2rem)] max-w-lg rounded-2xl p-6",
  bottom: "inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl p-6",
  top: "inset-x-0 top-0 max-h-[85vh] rounded-b-2xl p-6",
  right: "inset-y-0 right-0 w-full max-w-sm rounded-l-2xl p-6",
  left: "inset-y-0 left-0 w-full max-w-sm rounded-r-2xl p-6",
};

/**
 * Shared modal frame: portal, overlay, focus trap (Radix), slide-in motion, title and description wiring.
 * Panels open by sliding up from below and close by sliding back down. Reduced motion fades only.
 */
export function ModalShell({ appearance = "default", fullScreen, open, onOpenChange, placement = "center", title, description, hideTitle, showClose = true, locked, role = "dialog", className, children }: ModalShellProps) {
  const reduce = useReducedMotion();
  const from =
    placement === "center" ? { y: "-42%", x: "-50%" } :
    placement === "bottom" ? { y: "100%" } :
    placement === "top" ? { y: "-100%" } :
    placement === "right" ? { x: "100%" } : { x: "-100%" };
  const to = placement === "center" ? { y: "-50%", x: "-50%", opacity: 1 } : { x: 0, y: 0, opacity: 1 };
  const hidden = reduce ? { opacity: 0, ...(placement === "center" ? { x: "-50%", y: "-50%" } : {}) } : { ...from, opacity: placement === "center" ? 0 : 1 };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }} />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              role={role}
              {...(description ? {} : { "aria-describedby": undefined })}
              onEscapeKeyDown={(e) => locked && e.preventDefault()}
              onPointerDownOutside={(e) => (locked || role === "alertdialog") && e.preventDefault()}
              onInteractOutside={(e) => (locked || role === "alertdialog") && e.preventDefault()}
            >
              <motion.div
                className={cn(base, placeClass[placement], appearanceClass[appearance], fullScreen && placement === "center" && "!h-[calc(100%-2rem)] !max-w-none !rounded-2xl", className)}
                initial={hidden}
                animate={to}
                exit={hidden}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
              >
                <Dialog.Title className={cn("text-lg font-semibold leading-tight", hideTitle && "sr-only")}>{title}</Dialog.Title>
                {description && <Dialog.Description className="mt-1.5 text-sm text-muted-foreground">{description}</Dialog.Description>}
                {children}
                {showClose && (
                  <Dialog.Close
                    aria-label="Close"
                    className="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <XIcon className="size-4" />
                  </Dialog.Close>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

export function useControllable(open: boolean | undefined, defaultOpen: boolean | undefined, onOpenChange?: (o: boolean) => void) {
  const [inner, setInner] = React.useState(!!defaultOpen);
  const isOpen = open ?? inner;
  const set = React.useCallback(
    (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    },
    [open, onOpenChange]
  );
  return [isOpen, set] as const;
}

export const modalBtn =
  "inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";
export const modalBtnPrimary = cn(modalBtn, "bg-primary text-primary-foreground hover:bg-primary/90");
export const modalBtnDanger = cn(modalBtn, "bg-destructive text-destructive-foreground hover:bg-destructive/90");
export const modalBtnGhost = cn(modalBtn, "border border-input bg-transparent text-foreground hover:bg-muted");
