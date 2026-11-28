"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = 
  | "goat-dark" 
  | "goat-light" 
  | "leather-black" 
  | "midnight-blue" 
  | "cyber-neon" 
  | "glass-frost" 
  | "enterprise-gray" 
  | "luxury-gold";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export interface ThemeProviderProps {
  children: React.ReactNode;
  attribute?: string;
  defaultTheme?: string;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
}

const THEMES: Theme[] = ["goat-dark", "goat-light", "leather-black", "midnight-blue", "cyber-neon", "glass-frost", "enterprise-gray", "luxury-gold"];
const isLightTheme = (t: Theme) => t === "goat-light" || t === "glass-frost";

function applyTheme(newTheme: Theme) {
  const root = document.documentElement;
  THEMES.forEach((t) => root.classList.remove(`theme-${t}`));
  root.classList.remove("dark", "light");
  root.classList.add(`theme-${newTheme}`, isLightTheme(newTheme) ? "light" : "dark");
}

// The page's own class is the source of truth, so a click always flips what the user is looking at.
function readCurrent(): Theme {
  const root = document.documentElement;
  const found = THEMES.find((t) => root.classList.contains(`theme-${t}`));
  if (found) return found;
  const saved = localStorage.getItem("goat-theme") as Theme | null;
  return saved && THEMES.includes(saved) ? saved : "goat-light";
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>("goat-light");

  useEffect(() => {
    const current = readCurrent();
    applyTheme(current);
    setThemeState(current);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "goat-theme" || !e.newValue || !THEMES.includes(e.newValue as Theme)) return;
      applyTheme(e.newValue as Theme);
      setThemeState(e.newValue as Theme);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Apply, store and publish the same value in one step.
  const setTheme = (newTheme: Theme) => {
    applyTheme(newTheme);
    try { localStorage.setItem("goat-theme", newTheme); } catch {}
    setThemeState(newTheme);
  };

  const toggleTheme = () => setTheme(isLightTheme(readCurrent()) ? "leather-black" : "goat-light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
