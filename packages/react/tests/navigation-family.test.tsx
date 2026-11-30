import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  AlphaIndexRail,
  AnchorLinkHeadings,
  BackToTopProgress,
  BreadcrumbOverflow,
  DragReorderTabs,
  DrillDownMenu,
  FileTreeSidebar,
  FloatingPillSidebar,
  HideOnScrollNavbar,
  HoverExpandRail,
  PagerClassic,
  PagerCompact,
  PagerCursor,
  PagerDots,
  PagerLoadMore,
  PressPeekPreview,
  PrevNextArticleNav,
  PriorityPlusNav,
  QuantityNav,
  RailCollapseSidebar,
  ResponsiveNav,
  ScrollSpyTocNav,
  ScrollSyncTabs,
  StepTrailSidebar,
  WeekStripNav,
  getPageRange,
} from "../src";

const items = [
  { id: "a", label: "Alpha" },
  { id: "b", label: "Beta" },
  { id: "c", label: "Gamma" },
  { id: "d", label: "Delta" },
];

describe("pagers", () => {
  it("builds a page range with gaps", () => {
    expect(getPageRange(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(getPageRange(10, 20)).toEqual([1, "gap", 9, 10, 11, "gap", 20]);
    expect(getPageRange(1, 20)).toEqual([1, 2, 3, 4, 5, "gap", 20]);
    expect(getPageRange(20, 20)).toEqual([1, "gap", 16, 17, 18, 19, 20]);
  });

  it("PagerClassic moves and disables at the ends", () => {
    const onPageChange = vi.fn();
    render(<PagerClassic pageCount={5} onPageChange={onPageChange} />);
    const prev = screen.getByRole("button", { name: "Previous page" });
    expect(prev).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Page 5" }));
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
  });

  it("PagerClassic forwards ref and merges className last", () => {
    const ref = React.createRef<HTMLElement>();
    render(<PagerClassic ref={ref} pageCount={3} className="custom" />);
    expect(ref.current?.tagName).toBe("NAV");
    expect(ref.current).toHaveClass("custom");
  });

  it("PagerCompact validates the jump field", () => {
    const onPageChange = vi.fn();
    render(<PagerCompact pageCount={9} onPageChange={onPageChange} />);
    const input = screen.getByLabelText("Go to");
    fireEvent.change(input, { target: { value: "42" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(onPageChange).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "7" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onPageChange).toHaveBeenCalledWith(7);
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  it("PagerDots wraps when loop is on", () => {
    const onIndexChange = vi.fn();
    render(<PagerDots count={3} loop onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(onIndexChange).toHaveBeenCalledWith(2);
    expect(screen.getByRole("button", { name: "Go to 3 of 3" })).toHaveAttribute("aria-current", "true");
  });

  it("PagerLoadMore shows loading and the finished state", () => {
    const onLoadMore = vi.fn();
    const { rerender } = render(<PagerLoadMore loaded={10} total={30} onLoadMore={onLoadMore} />);
    fireEvent.click(screen.getByRole("button", { name: "Load more" }));
    expect(onLoadMore).toHaveBeenCalledTimes(1);
    rerender(<PagerLoadMore loaded={10} total={30} loading onLoadMore={onLoadMore} />);
    expect(screen.getByRole("button", { name: "Loading" })).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: "Loading" })).toBeDisabled();
    rerender(<PagerLoadMore loaded={30} total={30} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });

  it("PagerCursor updates the range and resets on page size change", () => {
    const onChange = vi.fn();
    render(<PagerCursor total={95} onChange={onChange} />);
    expect(screen.getByText(/1-10/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next rows" }));
    expect(onChange).toHaveBeenLastCalledWith({ offset: 10, pageSize: 10 });
    expect(screen.getByText(/11-20/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Rows"), { target: { value: "25" } });
    expect(onChange).toHaveBeenLastCalledWith({ offset: 0, pageSize: 25 });
  });
});

describe("sidebars", () => {
  const nav = items.map((i) => ({ ...i, icon: <span>*</span> }));

  it("RailCollapseSidebar collapses and keeps accessible names", () => {
    const onCollapsedChange = vi.fn();
    render(<RailCollapseSidebar items={nav} heading="Goat" onCollapsedChange={onCollapsedChange} />);
    expect(screen.getByText("Goat")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText("Goat")).toBeNull();
    expect(screen.getByRole("button", { name: "Beta" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Beta" }));
    expect(screen.getByRole("button", { name: "Beta" })).toHaveAttribute("aria-current", "page");
  });

  it("FloatingPillSidebar selects and moves focus with arrows", () => {
    const onValueChange = vi.fn();
    render(<FloatingPillSidebar items={items} onValueChange={onValueChange} />);
    const a = screen.getByRole("button", { name: "Alpha" });
    a.focus();
    fireEvent.keyDown(a, { key: "ArrowDown" });
    expect(screen.getByRole("button", { name: "Beta" })).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Gamma" }));
    expect(onValueChange).toHaveBeenCalledWith("c");
  });

  it("FileTreeSidebar opens folders with the keyboard and selects files", () => {
    const onValueChange = vi.fn();
    render(
      <FileTreeSidebar
        onValueChange={onValueChange}
        nodes={[
          { id: "src", label: "src", children: [{ id: "app", label: "app.tsx" }] },
          { id: "readme", label: "README.md" },
        ]}
      />
    );
    expect(screen.queryByText("app.tsx")).toBeNull();
    const src = screen.getByRole("button", { name: /src/ });
    fireEvent.keyDown(src, { key: "ArrowRight" });
    expect(screen.getByText("app.tsx")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /app.tsx/ }));
    expect(onValueChange).toHaveBeenCalledWith("app");
    fireEvent.keyDown(screen.getByRole("button", { name: /src/ }), { key: "ArrowLeft" });
  });

  it("StepTrailSidebar walks forward, back and fires onFinish", () => {
    const onFinish = vi.fn();
    const onCurrentChange = vi.fn();
    render(<StepTrailSidebar steps={[{ id: "1", label: "One" }, { id: "2", label: "Two" }]} onCurrentChange={onCurrentChange} onFinish={onFinish} />);
    expect(screen.getByRole("button", { name: /Two/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onCurrentChange).toHaveBeenCalledWith(1);
    expect(screen.getByRole("button", { name: /Two/ })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));
    expect(onFinish).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onCurrentChange).toHaveBeenLastCalledWith(0);
  });

  it("HoverExpandRail selects an item", () => {
    const onValueChange = vi.fn();
    render(<HoverExpandRail items={nav} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Delta" }));
    expect(onValueChange).toHaveBeenCalledWith("d");
  });
});

describe("menus and tabs", () => {
  it("PriorityPlusNav folds items past maxVisible into a menu", () => {
    const onValueChange = vi.fn();
    render(<PriorityPlusNav items={items} maxVisible={2} onValueChange={onValueChange} />);
    expect(screen.queryByRole("menuitem")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /More/ }));
    expect(screen.getAllByRole("menuitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("menuitem", { name: "Delta" }));
    expect(onValueChange).toHaveBeenCalledWith("d");
    expect(screen.queryByRole("menuitem")).toBeNull();
  });

  it("DrillDownMenu pushes, pops and reports leaf paths", () => {
    const onSelect = vi.fn();
    render(<DrillDownMenu onSelect={onSelect} items={[{ id: "p", label: "Parent", children: [{ id: "k", label: "Kid" }] }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Parent" }));
    expect(screen.getByRole("heading", { name: "Parent" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Kid" }));
    expect(onSelect).toHaveBeenCalledWith({ id: "k", label: "Kid" }, ["Parent", "Kid"]);
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("heading", { name: "Menu" })).toBeInTheDocument();
  });

  it("DragReorderTabs reorders with Alt+Arrow, closes and adds", () => {
    const onReorder = vi.fn();
    const onClose = vi.fn();
    const onAdd = vi.fn();
    render(<DragReorderTabs tabs={items.slice(0, 3).map((t) => ({ id: t.id, label: t.label }))} onReorder={onReorder} onClose={onClose} onAdd={onAdd} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "Alpha" }), { key: "ArrowRight", altKey: true });
    expect(onReorder).toHaveBeenCalledWith(["b", "a", "c"]);
    fireEvent.click(screen.getByRole("button", { name: "Close Beta" }));
    expect(onClose).toHaveBeenCalledWith("b");
    fireEvent.click(screen.getByRole("button", { name: "Add tab" }));
    expect(onAdd).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("tab", { name: "Gamma" }));
    expect(screen.getByRole("tab", { name: "Gamma" })).toHaveAttribute("aria-selected", "true");
  });

  it("ScrollSyncTabs follows clicks and arrow keys", () => {
    const onValueChange = vi.fn();
    render(<ScrollSyncTabs onValueChange={onValueChange} tabs={[{ id: "x", label: "X", content: "one" }, { id: "y", label: "Y", content: "two" }]} />);
    fireEvent.click(screen.getByRole("tab", { name: "Y" }));
    expect(onValueChange).toHaveBeenCalledWith("y");
    expect(screen.getByRole("tab", { name: "Y" })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenLastCalledWith("x");
  });

  it("PressPeekPreview opens on hold, runs actions, and treats a short press as onPress", () => {
    vi.useFakeTimers();
    const onPress = vi.fn();
    const onSelect = vi.fn();
    render(
      <PressPeekPreview preview="Preview body" actions={[{ id: "open", label: "Open", onSelect }]} onPress={onPress}>
        Card
      </PressPeekPreview>
    );
    const trigger = screen.getByRole("button", { name: "Card" });
    fireEvent.pointerDown(trigger);
    fireEvent.pointerUp(trigger);
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent.pointerDown(trigger);
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByText("Preview body")).toBeInTheDocument();
    fireEvent.pointerUp(trigger);
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("menuitem", { name: "Open" }));
    expect(onSelect).toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("PressPeekPreview opens from the keyboard", () => {
    render(<PressPeekPreview preview="Peek" actions={[{ id: "a", label: "Act" }]}>Card</PressPeekPreview>);
    fireEvent.keyDown(screen.getByRole("button", { name: "Card" }), { key: "F10", shiftKey: true });
    expect(screen.getByText("Peek")).toBeInTheDocument();
  });
});

describe("navbars", () => {
  it("ResponsiveNav toggles the menu and picks an item", () => {
    const onValueChange = vi.fn();
    render(<ResponsiveNav brand="Goat" items={items} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    const beta = screen.getAllByRole("button", { name: "Beta" });
    fireEvent.click(beta[beta.length - 1]);
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });

  it("QuantityNav tracks per tab quantities and the order total", () => {
    const onQuantitiesChange = vi.fn();
    render(<QuantityNav items={[{ id: "s", label: "Soap", unit: "bars", price: 4, step: 2 }, { id: "c", label: "Candle", unit: "packs", price: 10 }]} onQuantitiesChange={onQuantitiesChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Add 2 bars" }));
    expect(onQuantitiesChange).toHaveBeenCalledWith({ s: 2 });
    fireEvent.click(screen.getByRole("tab", { name: /Candle/ }));
    fireEvent.click(screen.getByRole("button", { name: "Add 1 packs" }));
    expect(screen.getByText("$18")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove 1 packs" })).not.toBeDisabled();
  });

  it("ScrollSpyTocNav marks and reports the clicked section", () => {
    const onValueChange = vi.fn();
    render(
      <>
        <section id="one">One</section>
        <section id="two">Two</section>
        <ScrollSpyTocNav items={[{ id: "one", label: "First" }, { id: "two", label: "Second" }]} onValueChange={onValueChange} />
      </>
    );
    fireEvent.click(screen.getByRole("link", { name: "Second" }));
    expect(onValueChange).toHaveBeenCalledWith("two");
    expect(screen.getByRole("link", { name: "Second" })).toHaveAttribute("aria-current", "location");
  });

  it("HideOnScrollNavbar hides going down and returns going up", () => {
    const onHiddenChange = vi.fn();
    render(<HideOnScrollNavbar brand="Goat" items={items} onHiddenChange={onHiddenChange} />);
    const bar = screen.getByRole("navigation", { name: "Main" });
    expect(bar).toHaveAttribute("data-hidden", "false");
    Object.defineProperty(window, "scrollY", { value: 300, configurable: true });
    fireEvent.scroll(window);
    expect(bar).toHaveAttribute("data-hidden", "true");
    Object.defineProperty(window, "scrollY", { value: 200, configurable: true });
    fireEvent.scroll(window);
    expect(bar).toHaveAttribute("data-hidden", "false");
    expect(onHiddenChange).toHaveBeenCalledWith(true);
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
  });
});

describe("page helpers", () => {
  it("BreadcrumbOverflow folds the middle into a menu", () => {
    const onSelect = vi.fn();
    const crumbs = ["Home", "Docs", "Guides", "Nav", "Pagers", "Dots"].map((l) => ({ id: l, label: l }));
    render(<BreadcrumbOverflow crumbs={crumbs} onSelect={onSelect} />);
    expect(screen.queryByText("Docs")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show 3 hidden levels" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Guides" }));
    expect(onSelect).toHaveBeenCalledWith({ id: "Guides", label: "Guides" });
    expect(screen.getByRole("button", { name: "Dots" })).toHaveAttribute("aria-current", "page");
  });

  it("BreadcrumbOverflow keeps short trails whole", () => {
    render(<BreadcrumbOverflow crumbs={[{ id: "a", label: "A" }, { id: "b", label: "B" }]} />);
    expect(screen.queryByRole("button", { name: /hidden levels/ })).toBeNull();
  });

  it("BackToTopProgress reflects progress and scrolls to top", () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
    render(<BackToTopProgress progress={0.5} />);
    const btn = screen.getByRole("button", { name: "Back to top" });
    expect(btn).toHaveAttribute("data-visible", "true");
    fireEvent.click(btn);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });

  it("BackToTopProgress is hidden until the threshold", () => {
    render(<BackToTopProgress />);
    expect(screen.getByLabelText("Back to top")).toHaveAttribute("data-visible", "false");
  });

  it("PrevNextArticleNav navigates by click and by keyboard", () => {
    const onNavigate = vi.fn();
    render(<PrevNextArticleNav keyboard prev={{ title: "Before" }} next={{ title: "After" }} onNavigate={onNavigate} />);
    fireEvent.click(screen.getByRole("button", { name: /Before/ }));
    expect(onNavigate).toHaveBeenCalledWith("prev", { title: "Before" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(onNavigate).toHaveBeenLastCalledWith("next", { title: "After" });
  });

  it("AnchorLinkHeadings copies a link and shows copied state", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const onCopy = vi.fn();
    render(<AnchorLinkHeadings headings={[{ id: "intro", text: "Intro" }]} getLink={(id) => `https://x.test/#${id}`} onCopy={onCopy} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy link to Intro" }));
    });
    expect(writeText).toHaveBeenCalledWith("https://x.test/#intro");
    expect(onCopy).toHaveBeenCalledWith("intro", "https://x.test/#intro");
    expect(screen.getByRole("button", { name: "Link to Intro copied" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Intro/ })).toHaveAttribute("id", "intro");
  });

  it("WeekStripNav moves by day, by week and marks days", () => {
    const onValueChange = vi.fn();
    render(<WeekStripNav defaultValue={new Date(2026, 10, 25)} weekStartsOn={1} marked={["2026-11-26"]} onValueChange={onValueChange} />);
    expect(screen.getByRole("heading", { name: /November 2026/ })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Next week" }));
    expect(onValueChange.mock.calls[0][0]).toEqual(new Date(2026, 11, 2));
    const group = screen.getByRole("group", { name: "Days" });
    fireEvent.keyDown(group, { key: "ArrowLeft" });
    expect(onValueChange).toHaveBeenCalledTimes(2);
  });

  it("AlphaIndexRail skips unavailable letters", () => {
    const onValueChange = vi.fn();
    render(<AlphaIndexRail available={["A", "C", "M"]} onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: "B" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "M" }));
    expect(onValueChange).toHaveBeenCalledWith("M");
    fireEvent.keyDown(screen.getByRole("navigation"), { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenLastCalledWith("C");
  });
});
