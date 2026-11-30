"use client";

import * as React from "react";
import { MenuPanel, type MenuPanelProps } from "../lib/menu-core";

export interface MenuListProps extends MenuPanelProps {}

/** The same menu panel as the floating menus, rendered inline. Good for settings lists and sidebars. */
const MenuList = React.forwardRef<HTMLDivElement, MenuListProps>(({ className, ...props }, ref) => (
  <MenuPanel ref={ref} className={["w-full shadow-none", className].filter(Boolean).join(" ")} {...props} />
));
MenuList.displayName = "MenuList";

export { MenuList };
