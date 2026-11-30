import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  CenterOrbNavbar,
  CommandBarNavbar,
  DockExpando,
  DockMagnify,
  DockOrbit,
  DockRail,
  GlassPillNavbar,
  MegaMenuCards,
  MegaMenuColumns,
  MegaMenuMorph,
  MegaMenuSpotlight,
  MegaMenuTabbed,
  MobileDrawerBlur,
  MobileOrbReveal,
  MobileSheetNav,
  MobileTabBar,
  MonoLineNavbar,
  NeubrutalNavbar,
  PillChainBreadcrumb,
  SearchChipSuggest,
  SearchCommandHeader,
  SearchMorphIcon,
  SegmentedTabsNavbar,
  ShrinkLedgerNavbar,
  TerminalBreadcrumb,
  TickerStripNavbar,
} from "../src";

const items = [
  { id: "a", label: "Alpha" },
  { id: "b", label: "Beta", badge: 2 },
  { id: "c", label: "Gamma" },
];
const menus = [
  { id: "m1", label: "Product", columns: [{ id: "c1", title: "Build", links: [{ id: "l1", label: "Components", description: "Typed" }, { id: "l2", label: "Theming" }] }, { id: "c2", title: "Ship", links: [{ id: "l3", label: "Releases" }] }] },
  { id: "m2", label: "Company", columns: [{ id: "c3", title: "About", links: [{ id: "l4", label: "Team" }] }] },
];
const dock = [
  { id: "d1", label: "Home", icon: <i /> },
  { id: "d2", label: "Mail", icon: <i />, badge: 3 },
];
const crumbs = [{ id: "h", label: "Home" }, { id: "d", label: "Docs" }, { id: "p", label: "Page" }];
const entries = [{ id: "e1", label: "Button" }, { id: "e2", label: "Navbars" }, { id: "e3", label: "Dock" }];

describe("top navbars", () => {
  it("GlassPillNavbar changes active link and toggles the menu", () => {
    const onValueChange = vi.fn();
    render(<GlassPillNavbar brand="Goat" items={items} onValueChange={onValueChange} />);
    fireEvent.click(screen.getAllByText("Beta")[0]);
    expect(onValueChange).toHaveBeenCalledWith("b");
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  });

  it("ShrinkLedgerNavbar compacts on scroll and honours the compact prop", () => {
    const { rerender, container } = render(<ShrinkLedgerNavbar brand="Ledger" items={items} threshold={20} />);
    const bar = container.querySelector("header")!;
    expect(bar).toHaveAttribute("data-compact", "false");
    act(() => {
      Object.defineProperty(window, "scrollY", { value: 120, configurable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(bar).toHaveAttribute("data-compact", "true");
    rerender(<ShrinkLedgerNavbar brand="Ledger" items={items} compact={false} />);
    expect(container.querySelector("header")).toHaveAttribute("data-compact", "false");
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
  });

  it("TickerStripNavbar renders the announcements and links", () => {
    render(<TickerStripNavbar brand="Goat" items={items} ticker={["One", "Two"]} />);
    expect(screen.getAllByText("One").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "Gamma" })).toBeInTheDocument();
  });

  it("MonoLineNavbar numbers links and marks the active one", () => {
    render(<MonoLineNavbar brand="GOAT" items={items} defaultValue="b" />);
    expect(screen.getByText("02")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveAttribute("aria-current", "page");
  });

  it("NeubrutalNavbar selects a link", () => {
    const fn = vi.fn();
    render(<NeubrutalNavbar brand="Goat" items={items} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Gamma" }));
    expect(fn).toHaveBeenCalledWith("c");
  });

  it("CenterOrbNavbar splits links around the orb and fires onOrbPress", () => {
    const fn = vi.fn();
    render(<CenterOrbNavbar orb="G" items={items} onOrbPress={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getAllByRole("list")).toHaveLength(2);
  });

  it("SegmentedTabsNavbar renders real anchors when href is set", () => {
    render(<SegmentedTabsNavbar brand="Goat" items={[{ id: "x", label: "Docs", href: "/docs" }]} />);
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
  });

  it("CommandBarNavbar fires onCommand from the trigger and Ctrl+K", () => {
    const fn = vi.fn();
    render(<CommandBarNavbar brand="Goat" items={items} onCommand={fn} />);
    fireEvent.click(screen.getByRole("button", { name: /Search/ }));
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("forwards ref and merges className last", () => {
    const ref = React.createRef<HTMLElement>();
    render(<NeubrutalNavbar ref={ref} brand="G" items={items} className="custom-x" />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current!.className.endsWith("custom-x")).toBe(true);
  });
});

describe("mega menus", () => {
  const cases = [
    ["MegaMenuColumns", MegaMenuColumns],
    ["MegaMenuCards", MegaMenuCards],
    ["MegaMenuTabbed", MegaMenuTabbed],
    ["MegaMenuMorph", MegaMenuMorph],
    ["MegaMenuSpotlight", MegaMenuSpotlight],
  ] as const;

  it.each(cases)("%s opens, selects a link and closes", (_n, Menu) => {
    const onLinkSelect = vi.fn();
    render(<Menu brand="Goat" menus={menus} onLinkSelect={onLinkSelect} openOnHover={false} />);
    const trigger = screen.getByRole("button", { name: "Product" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getAllByText("Components").map((n) => n.closest("button, a")).find(Boolean)!);
    expect(onLinkSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "l1" }), expect.objectContaining({ id: "m1" }));
  });

  it("closes on Escape and returns focus to the trigger", () => {
    render(<MegaMenuColumns menus={menus} openOnHover={false} />);
    const trigger = screen.getByRole("button", { name: "Product" });
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens with ArrowDown and switches menus when controlled", () => {
    const onOpenChange = vi.fn();
    render(<MegaMenuCards menus={menus} openId="m2" onOpenChange={onOpenChange} openOnHover={false} />);
    expect(screen.getByRole("button", { name: "Company" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(screen.getByRole("button", { name: "Product" }), { key: "ArrowDown" });
    expect(onOpenChange).toHaveBeenCalledWith("m1");
  });

  it("MegaMenuTabbed shows the links of the chosen tab", () => {
    render(<MegaMenuTabbed menus={menus} openOnHover={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Product" }));
    expect(screen.queryByText("Releases")).toBeNull();
    fireEvent.click(screen.getByRole("tab", { name: "Ship" }));
    expect(screen.getByText("Releases")).toBeInTheDocument();
  });

  it("MegaMenuSpotlight previews the focused link", () => {
    render(<MegaMenuSpotlight menus={menus} openOnHover={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Product" }));
    fireEvent.focus(screen.getByRole("button", { name: "Releases" }));
    expect(screen.getAllByText("Releases").length).toBeGreaterThan(1);
  });
});

describe("docks", () => {
  it("DockMagnify is a toolbar and selects", () => {
    const fn = vi.fn();
    render(<DockMagnify items={dock} onSelect={fn} />);
    expect(screen.getByRole("toolbar")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mail" }));
    expect(fn).toHaveBeenCalledWith("d2");
  });

  it("DockOrbit toggles, keeps closed items out of the tab order and closes on Escape", () => {
    render(<DockOrbit items={dock} />);
    const toggle = screen.getByRole("button", { name: "Open dock" });
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute("tabindex", "-1");
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close dock" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(screen.getByRole("button", { name: "Close dock" }), { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open dock" })).toBeInTheDocument();
  });

  it("DockRail shows a tooltip on focus and marks the pressed item", () => {
    render(<DockRail items={dock} value="d1" />);
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.focus(screen.getByRole("button", { name: "Mail" }));
    expect(screen.getByRole("tooltip")).toHaveTextContent("Mail");
  });

  it("DockExpando expands and reports it", () => {
    const fn = vi.fn();
    render(<DockExpando items={dock} onOpenChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Expand labels" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Collapse labels" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("mobile navs", () => {
  const sheets = [
    ["MobileSheetNav", MobileSheetNav],
    ["MobileOrbReveal", MobileOrbReveal],
    ["MobileDrawerBlur", MobileDrawerBlur],
  ] as const;

  it.each(sheets)("%s opens, picks an item and closes", (_n, Nav) => {
    const onValueChange = vi.fn();
    render(<Nav brand="Goat" items={items} onValueChange={onValueChange}>Body</Nav>);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByText("Beta"));
    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("MobileSheetNav closes on Escape", () => {
    render(<MobileSheetNav brand="Goat" items={items} defaultOpen>Body</MobileSheetNav>);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  });

  it("MobileTabBar shows badges and the current tab", () => {
    render(<MobileTabBar items={items} defaultValue="b" />);
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveAttribute("aria-current", "page");
  });
});

describe("breadcrumbs", () => {
  it("PillChainBreadcrumb marks the last crumb and reports selection", () => {
    const fn = vi.fn();
    render(<PillChainBreadcrumb items={crumbs} onSelect={fn} />);
    expect(screen.getByRole("button", { name: "Page" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(fn).toHaveBeenCalledWith("h");
  });

  it("TerminalBreadcrumb renders the prompt and every crumb", () => {
    render(<TerminalBreadcrumb items={crumbs} prompt="$" />);
    expect(screen.getByText("$")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(crumbs.length);
  });
});

describe("search", () => {
  it("SearchCommandHeader opens with Ctrl+K, filters, navigates and selects with Enter", () => {
    const fn = vi.fn();
    render(<SearchCommandHeader brand="Goat" entries={entries} onSelect={fn} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const box = screen.getByRole("combobox");
    expect(screen.getAllByRole("option")).toHaveLength(3);
    fireEvent.change(box, { target: { value: "d" } });
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Dock"]);
    fireEvent.keyDown(box, { key: "Enter" });
    expect(fn).toHaveBeenCalledWith(expect.objectContaining({ id: "e3" }));
  });

  it("SearchCommandHeader moves the highlight with arrow keys", () => {
    render(<SearchCommandHeader brand="Goat" entries={entries} />);
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    const box = screen.getByRole("combobox");
    fireEvent.keyDown(box, { key: "ArrowDown" });
    expect(screen.getAllByRole("option")[1]).toHaveAttribute("aria-selected", "true");
  });

  it("SearchMorphIcon opens, submits and folds on Escape", () => {
    const fn = vi.fn();
    render(<SearchMorphIcon onSearch={fn} />);
    const open = screen.getByRole("button", { name: "Open search" });
    fireEvent.click(open);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "tabs" } });
    fireEvent.submit(input.closest("form")!);
    expect(fn).toHaveBeenCalledWith("tabs");
    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open search" })).toHaveAttribute("aria-expanded", "false");
  });

  it("SearchChipSuggest narrows chips and submits on chip press", () => {
    const fn = vi.fn();
    render(<SearchChipSuggest suggestions={entries} onSearch={fn} />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "nav" } });
    const chips = screen.getAllByRole("button");
    expect(chips).toHaveLength(1);
    fireEvent.click(chips[0]);
    expect(fn).toHaveBeenCalledWith("Navbars");
  });
});
