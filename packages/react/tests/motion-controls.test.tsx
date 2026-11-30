import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SpringSwitch, SlideToConfirm, SegmentedControl } from "../src";

describe("SpringSwitch", () => {
  it("toggles uncontrolled and reports changes", () => {
    const onCheckedChange = vi.fn();
    render(<SpringSwitch aria-label="Auto save" onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole("switch", { name: "Auto save" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
  it("is controlled when checked is passed", () => {
    const onCheckedChange = vi.fn();
    render(<SpringSwitch aria-label="x" checked={false} onCheckedChange={onCheckedChange} variant="squish" />);
    const sw = screen.getByRole("switch");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "false");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
  it("does not toggle when disabled and forwards ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    const onCheckedChange = vi.fn();
    render(<SpringSwitch ref={ref} aria-label="x" disabled onCheckedChange={onCheckedChange} />);
    fireEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});

describe("SlideToConfirm", () => {
  it("confirms from the keyboard", () => {
    const onConfirm = vi.fn();
    render(<SlideToConfirm onConfirm={onConfirm} />);
    const el = screen.getByRole("button", { name: "Slide to confirm" });
    fireEvent.keyDown(el, { key: "Enter" });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Confirmed" })).toHaveAttribute("data-done", "true");
  });
  it("accepts custom labels", () => {
    render(<SlideToConfirm label="Slide to pay" />);
    expect(screen.getByRole("button", { name: "Slide to pay" })).toBeInTheDocument();
  });
});

describe("SegmentedControl", () => {
  const options = [
    { value: "off", label: "Off" },
    { value: "auto", label: "Auto" },
    { value: "on", label: "On" },
  ];
  it("selects uncontrolled and moves the active index", () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl aria-label="Responder" options={options} defaultValue="auto" onValueChange={onValueChange} />);
    const group = screen.getByRole("radiogroup", { name: "Responder" });
    expect(group).toHaveAttribute("data-active", "1");
    fireEvent.click(screen.getByRole("radio", { name: "On" }));
    expect(group).toHaveAttribute("data-active", "2");
    expect(onValueChange).toHaveBeenCalledWith("on");
  });
  it("is controlled when value is passed", () => {
    render(<SegmentedControl aria-label="x" options={options} value="off" />);
    fireEvent.click(screen.getByRole("radio", { name: "On" }));
    expect(screen.getByRole("radio", { name: "Off" })).toHaveAttribute("aria-checked", "true");
  });
});
