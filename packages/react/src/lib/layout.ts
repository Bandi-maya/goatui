/** Spacing scale shared by the layout primitives. Values map to the Tailwind spacing steps. */
export type GapToken = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;

export const GAP_CLASS: Record<GapToken, string> = { 0: "gap-0", 1: "gap-1", 2: "gap-2", 3: "gap-3", 4: "gap-4", 5: "gap-5", 6: "gap-6", 8: "gap-8", 10: "gap-10", 12: "gap-12" };
export const GAP_PX: Record<GapToken, number> = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48 };

export type Breakpoint = "sm" | "md" | "lg" | "xl";
export type DisplayKind = "block" | "flex" | "grid" | "inline" | "inline-block";

/** Classes are written out in full so Tailwind can see them. */
export const SHOW_FROM: Record<Breakpoint, Record<DisplayKind, string>> = {
  sm: { block: "hidden sm:block", flex: "hidden sm:flex", grid: "hidden sm:grid", inline: "hidden sm:inline", "inline-block": "hidden sm:inline-block" },
  md: { block: "hidden md:block", flex: "hidden md:flex", grid: "hidden md:grid", inline: "hidden md:inline", "inline-block": "hidden md:inline-block" },
  lg: { block: "hidden lg:block", flex: "hidden lg:flex", grid: "hidden lg:grid", inline: "hidden lg:inline", "inline-block": "hidden lg:inline-block" },
  xl: { block: "hidden xl:block", flex: "hidden xl:flex", grid: "hidden xl:grid", inline: "hidden xl:inline", "inline-block": "hidden xl:inline-block" },
};
export const HIDE_FROM: Record<Breakpoint, Record<DisplayKind, string>> = {
  sm: { block: "block sm:hidden", flex: "flex sm:hidden", grid: "grid sm:hidden", inline: "inline sm:hidden", "inline-block": "inline-block sm:hidden" },
  md: { block: "block md:hidden", flex: "flex md:hidden", grid: "grid md:hidden", inline: "inline md:hidden", "inline-block": "inline-block md:hidden" },
  lg: { block: "block lg:hidden", flex: "flex lg:hidden", grid: "grid lg:hidden", inline: "inline lg:hidden", "inline-block": "inline-block lg:hidden" },
  xl: { block: "block xl:hidden", flex: "flex xl:hidden", grid: "grid xl:hidden", inline: "inline xl:hidden", "inline-block": "inline-block xl:hidden" },
};

/** Parse 16/9, "16/9" or "4:3" into a number. Returns undefined for bad input. */
export function parseRatio(r: number | string | undefined): number | undefined {
  if (r === undefined) return undefined;
  if (typeof r === "number") return Number.isFinite(r) && r > 0 ? r : undefined;
  const m = r.trim().match(/^(\d+(?:\.\d+)?)\s*[/:]\s*(\d+(?:\.\d+)?)$/);
  if (m) { const v = Number(m[1]) / Number(m[2]); return Number.isFinite(v) && v > 0 ? v : undefined; }
  const n = Number(r);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}
