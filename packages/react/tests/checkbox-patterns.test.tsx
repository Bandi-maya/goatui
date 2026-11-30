import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProgressRing, CheckList, CheckboxMatrix, CheckboxOptionGroup, ScrollToAgree, SeatGrid, SwipeCheckRow, DotMatrixCheckbox } from "../src";

const items = ["a", "b", "c", "d"].map((v) => ({ value: v, label: v.toUpperCase() }));

describe("ProgressRing", () => {
  it("exposes progressbar values and default label", () => {
    render(<ProgressRing value={2} max={5} />);
    const pb = screen.getByRole("progressbar");
    expect(pb).toHaveAttribute("aria-valuenow", "2");
    expect(pb).toHaveTextContent("2/5");
  });
});

describe("CheckList", () => {
  it("select all, mixed state and shift range", () => {
    const fn = vi.fn();
    render(<CheckList aria-label="files" items={items} onValueChange={fn} />);
    const all = screen.getAllByRole("checkbox")[0];
    fireEvent.click(screen.getByRole("checkbox", { name: "A" }));
    expect(fn).toHaveBeenLastCalledWith(["a"]);
    expect(screen.getAllByRole("checkbox")[0]).toHaveAttribute("aria-checked", "mixed");
    fireEvent.click(screen.getByRole("checkbox", { name: "C" }), { shiftKey: true });
    expect(fn).toHaveBeenLastCalledWith(["a", "b", "c"]);
    fireEvent.click(all);
    expect(fn).toHaveBeenLastCalledWith(["a", "b", "c", "d"]);
  });
});

describe("CheckboxMatrix", () => {
  it("toggles a cell, a row and a column", () => {
    const fn = vi.fn();
    render(<CheckboxMatrix rows={["Gallery", "Invoices"]} columns={["View", "Edit"]} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Gallery View" }));
    expect(fn).toHaveBeenLastCalledWith({ "Gallery:View": true });
    fireEvent.click(screen.getByRole("button", { name: "Invoices" }));
    expect(fn).toHaveBeenLastCalledWith({ "Gallery:View": true, "Invoices:View": true, "Invoices:Edit": true });
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(screen.getByRole("checkbox", { name: "Gallery Edit" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("CheckboxOptionGroup", () => {
  it("selects options and shows meta", () => {
    const fn = vi.fn();
    render(<CheckboxOptionGroup aria-label="Extras" options={[{ value: "p", label: "Prints", meta: "$12" }, { value: "d", label: "Digital" }]} onValueChange={fn} />);
    expect(screen.getByText("$12")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /Prints/ }));
    expect(fn).toHaveBeenCalledWith(["p"]);
  });
});

describe("ScrollToAgree", () => {
  it("is locked until scrolled to the end", () => {
    const fn = vi.fn();
    const sh = vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(500);
    const ch = vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(100);
    render(<ScrollToAgree onAgreedChange={fn}>Long terms</ScrollToAgree>);
    const area = screen.getByLabelText("Terms");
    const cb = screen.getByRole("checkbox");
    expect(cb).toBeDisabled();
    area.scrollTop = 400;
    fireEvent.scroll(area);
    expect(cb).not.toBeDisabled();
    fireEvent.click(cb);
    expect(fn).toHaveBeenCalledWith(true);
    sh.mockRestore();
    ch.mockRestore();
  });
  it("needs no scrolling when the text fits", () => {
    render(<ScrollToAgree>Short</ScrollToAgree>);
    expect(screen.getByRole("checkbox")).not.toBeDisabled();
  });
});

describe("SeatGrid", () => {
  it("limits selection and disables taken seats", () => {
    const fn = vi.fn();
    render(<SeatGrid count={6} taken={[2]} max={2} onValueChange={fn} aria-label="Seats" />);
    expect(screen.getByRole("checkbox", { name: "Seat 2" })).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox", { name: "Seat 1" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Seat 3" }));
    expect(fn).toHaveBeenLastCalledWith([1, 3]);
    expect(screen.getByRole("checkbox", { name: "Seat 4" })).toBeDisabled();
  });
});

describe("SwipeCheckRow", () => {
  it("toggles via the tick button", () => {
    const fn = vi.fn();
    render(<SwipeCheckRow label="Call the venue" onCheckedChange={fn} />);
    const cb = screen.getByRole("checkbox", { name: "Call the venue" });
    fireEvent.click(cb);
    expect(cb).toHaveAttribute("aria-checked", "true");
    expect(fn).toHaveBeenCalledWith(true);
  });
});

describe("DotMatrixCheckbox", () => {
  it("toggles and renders its label", () => {
    const fn = vi.fn();
    render(<DotMatrixCheckbox label="Send me the gallery" onCheckedChange={fn} />);
    const cb = screen.getByRole("checkbox", { name: "Send me the gallery" });
    fireEvent.click(cb);
    expect(cb).toHaveAttribute("aria-checked", "true");
    expect(fn).toHaveBeenCalledWith(true);
  });
});
