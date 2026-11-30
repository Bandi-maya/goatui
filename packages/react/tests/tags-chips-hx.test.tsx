import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FlipTag, RemovableTags, ReorderableTags, TagInputHx as TagInput, FilterChips, SegmentedTags, HashTagCloud, PriorityTag } from "../src";

describe("FlipTag", () => {
  it("shows the front and flips on click", () => {
    render(<FlipTag front="v2.4.0" frontMeta="stable" back="Shipped 3d ago" backMeta="+41 −9" />);
    const btn = screen.getByRole("button", { name: "v2.4.0, press to show details" });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("v2.4.0")).toBeInTheDocument();
    expect(screen.getByText("+41 −9")).toBeInTheDocument();
  });
  it("forwards ref and className", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<FlipTag ref={ref} front="a" back="b" className="zz" data-testid="f" />);
    expect(screen.getByTestId("f")).toHaveClass("zz");
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("RemovableTags", () => {
  it("removes via button, Delete key, and restores from the pool", () => {
    const onTagsChange = vi.fn();
    render(<RemovableTags tags={["React", "CSS"]} pool={["React", "CSS", "Motion"]} onTagsChange={onTagsChange} label="Skills" />);
    fireEvent.click(screen.getByRole("button", { name: "Remove React" }));
    expect(onTagsChange).toHaveBeenCalledWith(["CSS"]);
    fireEvent.keyDown(screen.getByText("CSS").closest("li")!, { key: "Delete" });
    expect(onTagsChange).toHaveBeenCalledWith(["React"]);
    fireEvent.click(screen.getByRole("button", { name: "Restore" }));
    expect(onTagsChange).toHaveBeenCalledWith(["React", "CSS", "Motion"]);
    expect(screen.getByText(/of 3/)).toBeInTheDocument();
  });
});

describe("ReorderableTags", () => {
  it("renders items with numbers and reorders with Alt+Arrow", () => {
    const onReorder = vi.fn();
    render(<ReorderableTags items={["A", "B", "C"]} onReorder={onReorder} />);
    expect(screen.getByText("01")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByText("B").closest("[tabindex]")!, { key: "ArrowUp", altKey: true });
    expect(onReorder).toHaveBeenCalledWith(["B", "A", "C"]);
    fireEvent.keyDown(screen.getByText("B").closest("[tabindex]")!, { key: "ArrowDown", altKey: true });
    expect(onReorder).toHaveBeenCalledWith(["A", "C", "B"]);
  });
});

describe("TagInput", () => {
  const POOL = ["Figma", "Framer", "Storybook"];
  it("filters the pool and adds on Enter", () => {
    const onTagsChange = vi.fn();
    render(<TagInput options={POOL} tags={["Figma"]} onTagsChange={onTagsChange} />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "fr" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onTagsChange).toHaveBeenCalledWith(["Figma", "Framer"]);
  });
  it("creates new values and removes the last tag on Backspace", () => {
    const onTagsChange = vi.fn();
    render(<TagInput options={POOL} tags={["Figma"]} onTagsChange={onTagsChange} />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "Zod" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onTagsChange).toHaveBeenCalledWith(["Figma", "Zod"]);
    fireEvent.change(input, { target: { value: "" } });
    fireEvent.keyDown(input, { key: "Backspace" });
    expect(onTagsChange).toHaveBeenCalledWith([]);
  });
  it("marks the combobox ARIA wiring", () => {
    render(<TagInput options={POOL} tags={[]} />);
    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "s" } });
    expect(input).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });
});

describe("FilterChips", () => {
  it("toggles chips, counts and clears", () => {
    const onSelectedChange = vi.fn();
    render(<FilterChips options={["Design", "Code"]} selected={["Design"]} onSelectedChange={onSelectedChange} />);
    const design = screen.getByRole("button", { name: /Design/ });
    expect(design).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Code" }));
    expect(onSelectedChange).toHaveBeenCalledWith(["Design", "Code"]);
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onSelectedChange).toHaveBeenCalledWith([]);
  });
});

describe("SegmentedTags", () => {
  const OPTS = [{ label: "Day", value: 128 }, { label: "Week", value: 904 }];
  it("acts as a radiogroup with a readout", () => {
    const onValueChange = vi.fn();
    render(<SegmentedTags options={OPTS} value={1} onValueChange={onValueChange} unit="visits" />);
    expect(screen.getByRole("radio", { name: "Week" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("904")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Day" }));
    expect(onValueChange).toHaveBeenCalledWith(0);
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(0);
  });
});

describe("HashTagCloud", () => {
  it("expands the count on focus and reports clicks", () => {
    const onTagClick = vi.fn();
    render(<HashTagCloud tags={[{ label: "react", count: 3410 }]} onTagClick={onTagClick} />);
    const btn = screen.getByRole("button", { name: "#react, 3,410 posts" });
    fireEvent.focus(btn);
    expect(screen.getByText("3,410")).toBeInTheDocument();
    fireEvent.click(btn);
    expect(onTagClick).toHaveBeenCalledWith("react");
  });
});

describe("PriorityTag", () => {
  it("cycles levels on press", () => {
    const onValueChange = vi.fn();
    render(<PriorityTag value={1} onValueChange={onValueChange} />);
    const btn = screen.getByRole("button", { name: "Priority: Medium. Press to change." });
    expect(btn).toHaveTextContent("Medium");
    fireEvent.click(btn);
    expect(onValueChange).toHaveBeenCalledWith(2);
  });
  it("clamps and wraps at the top level", () => {
    const onValueChange = vi.fn();
    render(<PriorityTag value={9} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Urgent/ }));
    expect(onValueChange).toHaveBeenCalledWith(0);
  });
});
