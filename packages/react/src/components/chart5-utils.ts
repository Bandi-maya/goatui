/** Round a max value up to a tidy axis end. */
export function niceMax(max: number): number {
  if (max <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

export const SERIES_CLASSES = ["fill-primary", "fill-success", "fill-warning", "fill-destructive", "fill-muted-foreground"];
export const SERIES_STROKES = ["stroke-primary", "stroke-success", "stroke-warning", "stroke-destructive", "stroke-muted-foreground"];
