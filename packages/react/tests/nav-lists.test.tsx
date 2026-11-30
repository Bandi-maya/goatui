import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { JumpPager, RangePager, CrumbSiblings, OutlineTree, RuledFileTree, ScrollSpyToc, ProgressToc } from "../src";

describe("pagination", () => {
  it("JumpPager clamps typed pages and disables the ends", () => {
    const fn = vi.fn();
    render(<JumpPager pageCount={8} onPageChange={fn} />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    const input = screen.getByLabelText("Page number");
    fireEvent.change(input, { target: { value: "99" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(fn).toHaveBeenCalledWith(8);
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
  });
  it("RangePager shows the range and steps", () => {
    render(<RangePager total={25} pageSize={10} />);
    expect(screen.getByText("1 to 10")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("21 to 25")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
  });
});
describe("breadcrumbs", () => {
  it("CrumbSiblings opens siblings, selects, and closes on Escape", () => {
    const fn = vi.fn();
    render(<CrumbSiblings onNavigate={fn} items={[{ id: "h", label: "Home" }, { id: "d", label: "Docs", siblings: [{ id: "d", label: "Docs" }, { id: "b", label: "Blog" }] }, { id: "p", label: "Page" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Docs" }));
    fireEvent.click(screen.getByRole("button", { name: "Blog" }));
    expect(fn).toHaveBeenCalledWith("d", "b");
    expect(screen.queryByRole("listbox")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Docs" }));
    fireEvent.keyDown(screen.getByRole("navigation"), { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(screen.getByRole("button", { name: "Page" })).toHaveAttribute("aria-current", "page");
  });
});
const nodes = [{ id: "a", label: "Alpha", children: [{ id: "a1", label: "Alpha one" }] }, { id: "b", label: "Beta" }];
describe("trees", () => {
  it("OutlineTree opens with the keyboard and selects", () => {
    const fn = vi.fn();
    render(<OutlineTree nodes={nodes} onValueChange={fn} />);
    expect(screen.queryByText("Alpha one")).toBeNull();
    const a = screen.getByRole("treeitem", { name: /Alpha$/ });
    a.focus();
    fireEvent.keyDown(a, { key: "ArrowRight" });
    expect(screen.getByText("Alpha one")).toBeInTheDocument();
    fireEvent.keyDown(a, { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("treeitem", { name: /Beta/ }));
    expect(fn).toHaveBeenCalledWith("b");
    fireEvent.keyDown(a, { key: "ArrowLeft" });
    expect(screen.queryByText("Alpha one")).toBeNull();
  });
  it("RuledFileTree sorts folders first and reports the path", () => {
    const fn = vi.fn();
    render(<RuledFileTree defaultOpen={["src"]} onValueChange={fn} files={[{ name: "a.md" }, { name: "src", children: [{ name: "x.ts", badge: "M" }] }]} />);
    const btns = screen.getAllByRole("button");
    expect(btns[0]).toHaveTextContent("src");
    fireEvent.click(screen.getByRole("button", { name: /x\.ts/ }));
    expect(fn).toHaveBeenCalledWith("src/x.ts");
  });
});
describe("contents", () => {
  it("ScrollSpyToc marks the clicked heading", () => {
    render(<ScrollSpyToc observe={false} items={[{ id: "i1", label: "Intro" }, { id: "i2", label: "Usage", level: 2 }]} />);
    fireEvent.click(screen.getByRole("link", { name: "Usage" }));
    expect(screen.getByRole("link", { name: "Usage" })).toHaveAttribute("aria-current", "location");
  });
  it("ProgressToc reports percent and index", () => {
    const fn = vi.fn();
    render(<ProgressToc items={[{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C" }]} onCurrentChange={fn} />);
    expect(screen.getByText("0% read")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByText("50% read")).toBeInTheDocument();
    expect(fn).toHaveBeenCalledWith(1, expect.objectContaining({ id: "b" }));
  });
});
