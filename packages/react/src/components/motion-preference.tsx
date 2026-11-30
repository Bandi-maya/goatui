"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MotionMode = "system" | "reduce" | "allow";

export interface MotionPreferenceState { mode: MotionMode; /** The result: true when animations should be cut back. */ reduced: boolean; setMode: (mode: MotionMode) => void }

const Ctx = React.createContext<MotionPreferenceState | null>(null);
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia(QUERY);
  mq.addEventListener?.("change", cb);
  return () => mq.removeEventListener?.("change", cb);
}
const getSystem = () => (typeof window !== "undefined" && !!window.matchMedia?.(QUERY).matches);

/** True when the operating system asks for reduced motion. Updates live. */
export function useSystemReducedMotion(): boolean {
  return React.useSyncExternalStore(subscribe, getSystem, () => false);
}

export interface MotionPreferenceProviderProps {
  /** Controlled mode. */
  mode?: MotionMode;
  defaultMode?: MotionMode;
  onModeChange?: (mode: MotionMode) => void;
  /** localStorage key to remember the choice. Leave out to not store. */
  storageKey?: string;
  /** Set data-motion="reduce" or "allow" on the html element, for CSS that wants it. Default true. */
  applyToDocument?: boolean;
  children?: React.ReactNode;
}

/** App-wide reduced motion setting with three modes: follow the system, always reduce, always allow. The user's explicit choice wins over the system. Read it with useMotionPreference().reduced. */
export function MotionPreferenceProvider({ mode: modeProp, defaultMode = "system", onModeChange, storageKey, applyToDocument = true, children }: MotionPreferenceProviderProps) {
  const system = useSystemReducedMotion();
  const [inner, setInner] = React.useState<MotionMode>(() => {
    if (storageKey && typeof window !== "undefined") { try { const s = window.localStorage.getItem(storageKey); if (s === "system" || s === "reduce" || s === "allow") return s; } catch { /* storage blocked */ } }
    return defaultMode;
  });
  const mode = modeProp ?? inner;
  const setMode = React.useCallback((m: MotionMode) => {
    if (modeProp === undefined) setInner(m);
    if (storageKey) { try { window.localStorage.setItem(storageKey, m); } catch { /* storage blocked */ } }
    onModeChange?.(m);
  }, [modeProp, storageKey, onModeChange]);
  const reduced = mode === "reduce" || (mode === "system" && system);
  React.useEffect(() => {
    if (!applyToDocument) return;
    const el = document.documentElement;
    el.dataset.motion = reduced ? "reduce" : "allow";
    return () => { delete el.dataset.motion; };
  }, [reduced, applyToDocument]);
  const value = React.useMemo(() => ({ mode, reduced, setMode }), [mode, reduced, setMode]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Current motion preference. Outside a provider it follows the system setting and setMode does nothing. */
export function useMotionPreference(): MotionPreferenceState {
  const ctx = React.useContext(Ctx);
  const system = useSystemReducedMotion();
  return ctx ?? { mode: "system", reduced: system, setMode: () => {} };
}

export interface MotionPreferenceSwitchProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> { label?: string }

/** Switch row for Reduce motion. Switching on forces reduced; off forces allow. The helper line says what the system asks for while no choice is stored (mode is system). */
export function MotionPreferenceSwitch({ label = "Reduce motion", className, ...props }: MotionPreferenceSwitchProps) {
  const { mode, reduced, setMode } = useMotionPreference();
  const system = useSystemReducedMotion();
  return (
    <div className={cn("flex items-center justify-between gap-4", className)} {...props}>
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{mode === "system" ? `Following your device (${system ? "reduced" : "full motion"})` : mode === "reduce" ? "Always reduced" : "Always full motion"}</p>
      </div>
      <button type="button" role="switch" aria-checked={reduced} aria-label={label} onClick={() => setMode(reduced ? "allow" : "reduce")} className="relative inline-flex h-11 w-14 shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring">
        <span aria-hidden className={cn("relative inline-flex h-6 w-10 rounded-full border border-border transition-colors motion-reduce:transition-none", reduced ? "bg-primary" : "bg-muted")}>
          <span className={cn("absolute top-0.5 size-[18px] rounded-full bg-background shadow transition-transform motion-reduce:transition-none", reduced ? "translate-x-[18px]" : "translate-x-0.5")} />
        </span>
      </button>
    </div>
  );
}
