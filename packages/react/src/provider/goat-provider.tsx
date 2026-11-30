"use client";

import * as React from "react";

export const GOAT_THEMES = [
  "goat-light",
  "goat-dark",
  "leather-black",
  "midnight-blue",
  "cyber-neon",
  "glass-frost",
  "enterprise-gray",
  "luxury-gold",
] as const;

export type GoatTheme = (typeof GOAT_THEMES)[number];
export type GoatMode = "light" | "dark";

const LIGHT_THEMES: readonly GoatTheme[] = ["goat-light", "glass-frost"];
const DEFAULT_STORAGE_KEY = "goat-theme";

export function isGoatTheme(value: unknown): value is GoatTheme {
  return typeof value === "string" && (GOAT_THEMES as readonly string[]).includes(value);
}

export function themeMode(theme: GoatTheme): GoatMode {
  return LIGHT_THEMES.includes(theme) ? "light" : "dark";
}

function applyThemeClass(theme: GoatTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const t of GOAT_THEMES) root.classList.remove(`theme-${t}`);
  root.classList.remove("dark", "light");
  root.classList.add(`theme-${theme}`, themeMode(theme));
}

function readStoredTheme(storageKey: string): GoatTheme | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(storageKey);
    return isGoatTheme(value) ? value : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(storageKey: string, theme: GoatTheme) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    /* storage unavailable (private mode, quota): theme stays session-only */
  }
}

export interface GoatThemeContextValue {
  theme: GoatTheme;
  mode: GoatMode;
  themes: readonly GoatTheme[];
  setTheme: (theme: GoatTheme) => void;
  toggleTheme: () => void;
}

const GoatThemeContext = React.createContext<GoatThemeContextValue | null>(null);

export interface GoatProviderProps {
  children?: React.ReactNode;
  /** Controlled theme. When set, the provider stops managing theme state. */
  theme?: GoatTheme;
  /** Initial theme for uncontrolled usage. Default "goat-light". */
  defaultTheme?: GoatTheme;
  /** localStorage key used to persist the theme. Default "goat-theme". */
  storageKey?: string;
  /** Persist and restore the theme via localStorage. Default true. */
  enableStorage?: boolean;
  onThemeChange?: (theme: GoatTheme) => void;
}

export function GoatProvider({
  children,
  theme: controlledTheme,
  defaultTheme = "goat-light",
  storageKey = DEFAULT_STORAGE_KEY,
  enableStorage = true,
  onThemeChange,
}: GoatProviderProps) {
  const isControlled = controlledTheme !== undefined;
  const [uncontrolledTheme, setUncontrolledTheme] = React.useState<GoatTheme>(
    () => (enableStorage ? readStoredTheme(storageKey) : null) ?? defaultTheme
  );
  const theme = controlledTheme ?? uncontrolledTheme;

  // Keep the document class in sync with the active theme.
  React.useEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  // Cross-tab sync for uncontrolled, persisted usage.
  React.useEffect(() => {
    if (isControlled || !enableStorage || typeof window === "undefined") return;
    const onStorage = (event: StorageEvent) => {
      if (event.key !== storageKey || !isGoatTheme(event.newValue)) return;
      setUncontrolledTheme(event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [isControlled, enableStorage, storageKey]);

  const setTheme = React.useCallback(
    (next: GoatTheme) => {
      if (!isGoatTheme(next)) return;
      if (isControlled) {
        // The parent owns the theme; just signal the requested change.
        onThemeChange?.(next);
        return;
      }
      setUncontrolledTheme(next);
      applyThemeClass(next);
      if (enableStorage) writeStoredTheme(storageKey, next);
      onThemeChange?.(next);
    },
    [isControlled, enableStorage, storageKey, onThemeChange]
  );

  const toggleTheme = React.useCallback(() => {
    setTheme(themeMode(theme) === "dark" ? "goat-light" : "goat-dark");
  }, [setTheme, theme]);

  const value = React.useMemo<GoatThemeContextValue>(
    () => ({ theme, mode: themeMode(theme), themes: GOAT_THEMES, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return <GoatThemeContext.Provider value={value}>{children}</GoatThemeContext.Provider>;
}

export function useGoatTheme(): GoatThemeContextValue {
  const context = React.useContext(GoatThemeContext);
  if (!context) {
    throw new Error("useGoatTheme must be used within a <GoatProvider>.");
  }
  return context;
}
