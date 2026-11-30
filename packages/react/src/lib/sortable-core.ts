/** Pure helpers for reordering. No React, no DOM. */

export function reorder<T>(items: readonly T[], from: number, to: number): T[] {
  const n = items.length;
  if (from < 0 || from >= n) return items.slice();
  const t = Math.min(Math.max(to, 0), n - 1);
  if (from === t) return items.slice();
  const out = items.slice();
  const [it] = out.splice(from, 1);
  out.splice(t, 0, it);
  return out;
}

/** Move a group of ids next to a target id, keeping the group's own order. The group goes after the target when after is true. A target inside the group is a no-op. */
export function moveGroupNear<T>(items: readonly T[], ids: readonly string[], targetId: string, after: boolean, getId: (t: T) => string): T[] {
  const set = new Set(ids);
  if (set.has(targetId) || !items.some((i) => getId(i) === targetId)) return items.slice();
  const group = items.filter((i) => set.has(getId(i)));
  if (group.length === 0) return items.slice();
  const rest = items.filter((i) => !set.has(getId(i)));
  const at = rest.findIndex((i) => getId(i) === targetId);
  rest.splice(at + (after ? 1 : 0), 0, ...group);
  return rest;
}

/** Shift a group of ids one step up (delta -1) or down (+1). Selected items stop at the edge, and gaps between them are kept. */
export function shiftGroup<T>(items: readonly T[], ids: readonly string[], delta: -1 | 1, getId: (t: T) => string): T[] {
  const set = new Set(ids);
  const out = items.slice();
  const n = out.length;
  if (delta === -1) {
    for (let i = 1; i < n; i++) if (set.has(getId(out[i])) && !set.has(getId(out[i - 1]))) [out[i - 1], out[i]] = [out[i], out[i - 1]];
  } else {
    for (let i = n - 2; i >= 0; i--) if (set.has(getId(out[i])) && !set.has(getId(out[i + 1]))) [out[i + 1], out[i]] = [out[i], out[i + 1]];
  }
  return out;
}

export interface Box { left: number; top: number; width: number; height: number }

/** Index of the box whose center is nearest to the point. axis "y" or "x" compares one axis only, "both" uses distance. Returns -1 for no boxes. */
export function nearestIndex(boxes: readonly Box[], x: number, y: number, axis: "x" | "y" | "both" = "both"): number {
  let best = -1;
  let bestD = Infinity;
  boxes.forEach((b, i) => {
    const dx = b.left + b.width / 2 - x;
    const dy = b.top + b.height / 2 - y;
    const d = axis === "y" ? Math.abs(dy) : axis === "x" ? Math.abs(dx) : dx * dx + dy * dy;
    if (d < bestD) { bestD = d; best = i; }
  });
  return best;
}

/* Tree helpers */
export interface TreeNode { id: string; label: string; children?: TreeNode[] }

function mapTree(nodes: TreeNode[], fn: (siblings: TreeNode[], parent: TreeNode | null) => TreeNode[], parent: TreeNode | null = null): TreeNode[] {
  const next = fn(nodes, parent);
  if (next !== nodes) return next;
  return next.map((n) => (n.children ? { ...n, children: mapTree(n.children, fn, n) } : n));
}

export function findNode(nodes: readonly TreeNode[], id: string): TreeNode | undefined {
  for (const n of nodes) {
    if (n.id === id) return n;
    const f = n.children && findNode(n.children, id);
    if (f) return f;
  }
  return undefined;
}

/** Move a node up or down among its siblings. */
export function moveNode(tree: TreeNode[], id: string, delta: -1 | 1): TreeNode[] {
  return mapTree(tree, (siblings) => {
    const i = siblings.findIndex((s) => s.id === id);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= siblings.length) return siblings;
    return reorder(siblings, i, j);
  });
}

/** Indent: become the last child of the previous sibling. No-op for a first sibling. */
export function indentNode(tree: TreeNode[], id: string): TreeNode[] {
  return mapTree(tree, (siblings) => {
    const i = siblings.findIndex((s) => s.id === id);
    if (i <= 0) return siblings;
    const prev = siblings[i - 1];
    const merged = { ...prev, children: [...(prev.children ?? []), siblings[i]] };
    return [...siblings.slice(0, i - 1), merged, ...siblings.slice(i + 1)];
  });
}

/** Outdent: become the next sibling of the parent. No-op at the top level. */
export function outdentNode(tree: TreeNode[], id: string): TreeNode[] {
  return mapTree(tree, (siblings) => {
    const pi = siblings.findIndex((p) => p.children?.some((c) => c.id === id));
    if (pi < 0) return siblings;
    const parent = siblings[pi];
    const child = parent.children!.find((c) => c.id === id)!;
    const rest = parent.children!.filter((c) => c.id !== id);
    const newParent: TreeNode = rest.length ? { ...parent, children: rest } : (({ children: _c, ...p }) => p)(parent);
    return [...siblings.slice(0, pi), newParent, child, ...siblings.slice(pi + 1)];
  });
}

/** Visible order of ids, depth first. */
export function flattenIds(nodes: readonly TreeNode[]): string[] {
  return nodes.flatMap((n) => [n.id, ...(n.children ? flattenIds(n.children) : [])]);
}

/* Grid helpers */
export interface GridItem { id: string; x: number; y: number; w: number; h: number; label?: string }

export const snapToGrid = (value: number, cell: number) => (cell > 0 ? Math.round(value / cell) : value);

export function clampItem(item: GridItem, cols: number, rows: number): GridItem {
  const w = Math.min(Math.max(1, item.w), cols);
  const h = Math.min(Math.max(1, item.h), rows);
  return { ...item, w, h, x: Math.min(Math.max(0, item.x), cols - w), y: Math.min(Math.max(0, item.y), rows - h) };
}

export function collides(a: GridItem, b: GridItem): boolean {
  return a.id !== b.id && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}
