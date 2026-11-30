import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DrawnCheckbox, CheckboxCard, ChipCheckGroup } from "../src";

describe("DrawnCheckbox", () => {
  it("toggles uncontrolled and reports changes", () => {
    const fn = vi.fn();
    render(<DrawnCheckbox aria-label="Terms" onCheckedChange={fn} />);
    const cb = screen.getByRole("checkbox", { name: "Terms" });
    expect(cb).toHaveAttribute("aria-checked", "false");
    fireEvent.click(cb);
    expect(cb).toHaveAttribute("aria-checked", "true");
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("renders mixed and checks it on click", () => {
    const fn = vi.fn();
    render(<DrawnCheckbox aria-label="All" checked="indeterminate" onCheckedChange={fn} />);
    const cb = screen.getByRole("checkbox");
    expect(cb).toHaveAttribute("aria-checked", "mixed");
    fireEvent.click(cb);
    expect(fn).toHaveBeenCalledWith(true);
    expect(cb).toHaveAttribute("aria-checked", "mixed");
  });
  it("forwards ref and respects disabled", () => {
    const ref = React.createRef<HTMLButtonElement>();
    const fn = vi.fn();
    render(<DrawnCheckbox ref={ref} aria-label="x" disabled onCheckedChange={fn} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(fn).not.toHaveBeenCalled();
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});

describe("CheckboxCard", () => {
  it("toggles and shows title, value and description", () => {
    const fn = vi.fn();
    render(<CheckboxCard title="Pro" value="$12" description="For small teams" onCheckedChange={fn} />);
    const card = screen.getByRole("checkbox");
    expect(card).toHaveTextContent("$12");
    expect(card).toHaveTextContent("For small teams");
    fireEvent.click(card);
    expect(card).toHaveAttribute("aria-checked", "true");
    expect(fn).toHaveBeenCalledWith(true);
  });
});

describe("ChipCheckGroup", () => {
  it("selects and deselects chips", () => {
    const fn = vi.fn();
    render(<ChipCheckGroup aria-label="Interests" options={["Design", "Motion"]} defaultValue={["Design"]} onValueChange={fn} />);
    expect(screen.getByRole("checkbox", { name: "Design" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("checkbox", { name: "Motion" }));
    expect(fn).toHaveBeenLastCalledWith(["Design", "Motion"]);
    fireEvent.click(screen.getByRole("checkbox", { name: "Design" }));
    expect(fn).toHaveBeenLastCalledWith(["Motion"]);
  });
  it("is controlled when value is passed", () => {
    render(<ChipCheckGroup aria-label="x" options={["A", "B"]} value={["A"]} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "B" }));
    expect(screen.getByRole("checkbox", { name: "B" })).toHaveAttribute("aria-checked", "false");
  });
});
