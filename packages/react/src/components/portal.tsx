"use client";

import * as React from "react";
import { createPortal } from "react-dom";

const subscribe = () => () => {};

/** True after hydration on the client, false on the server and during the first hydration render. */
export function useIsClient(): boolean {
  return React.useSyncExternalStore(subscribe, () => true, () => false);
}

export interface PortalProps {
  children: React.ReactNode;
  /** Where to render. An element, or a function that returns one. Default document.body. */
  container?: Element | null | (() => Element | null);
}

/** Renders children into another DOM node. Renders nothing on the server. */
export function Portal({ children, container }: PortalProps) {
  const client = useIsClient();
  if (!client) return null;
  const target = typeof container === "function" ? container() : container;
  const node = target === undefined ? document.body : target;
  return node ? createPortal(children, node) : null;
}
