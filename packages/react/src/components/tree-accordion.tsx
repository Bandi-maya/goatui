"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, focusRing, useIds, useMultiOpen, useT, KitIcon, type MultiOpenProps } from "../lib/accordion-kit";

export interface TreeNode {
  name: string;
  /** When present the node is a folder. */
  children?: readonly TreeNode[];
}

export interface TreeAccordionProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "defaultValue" | "onChange">, MultiOpenProps {
  nodes: readonly TreeNode[];
}

type Ctx = { isOpen: (p: string) => boolean; toggle: (p: string) => void; ids: ReturnType<typeof useIds> };

function Branch({ node, path, depth, ctx }: { node: TreeNode; path: string; depth: number; ctx: Ctx }) {
  const t = useT();
  const pad = { paddingLeft: depth * 20 + 8 };
  if (!node.children) {
    return (
      <li>
        <span style={pad} className="flex min-h-11 items-center gap-2 pr-2 text-sm text-muted-foreground">
          <span className="w-3" />
          <KitIcon name="file" size={14} />
          {node.name}
        </span>
      </li>
    );
  }
  const open = ctx.isOpen(path);
  return (
    <li>
      <button type="button" id={ctx.ids.h(path)} style={pad} aria-expanded={open} aria-controls={ctx.ids.p(path)} onClick={() => ctx.toggle(path)} className={cn("flex min-h-11 w-full items-center gap-2 pr-2 text-left text-sm font-medium hover:bg-muted", focusRing)}>
        <motion.span animate={{ rotate: open ? 0 : -90 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
          <KitIcon name="chevron" size={12} />
        </motion.span>
        <KitIcon name="folder" size={14} className="text-primary" />
        {node.name}
      </button>
      <Reveal open={open} id={ctx.ids.p(path)} labelledBy={ctx.ids.h(path)}>
        <ul>
          {node.children.map((c) => (
            <Branch key={c.name} node={c} path={`${path}/${c.name}`} depth={depth + 1} ctx={ctx} />
          ))}
        </ul>
      </Reveal>
    </li>
  );
}

/** Recursive folders with indent and rotating chevrons. Multi-open at any depth. Open state keys are slash paths. */
const TreeAccordion = React.forwardRef<HTMLUListElement, TreeAccordionProps>(
  ({ nodes, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useMultiOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    return (
      <ul ref={ref} className={cn("w-full rounded-xl border border-border bg-card py-1 text-card-foreground", className)} {...props}>
        {nodes.map((n) => (
          <Branch key={n.name} node={n} path={n.name} depth={0} ctx={{ isOpen: d.isOpen, toggle: d.toggle, ids }} />
        ))}
      </ul>
    );
  }
);
TreeAccordion.displayName = "TreeAccordion";

export { TreeAccordion };
