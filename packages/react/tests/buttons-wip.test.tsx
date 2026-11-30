import * as React from "react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CopyButton, FlairButton, HoldButton, PressButton, QuantityStepper, StatusButton } from "../src";

describe("StatusButton", () => {
  it("goes idle, busy, done while the action runs", async () => {
    let finish!: () => void;
    const onAction = vi.fn(() => new Promise<void>((r) => (finish = r)));
    render(<StatusButton onAction={onAction} />);
    const b = screen.getByRole("button");
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-busy", "true");
    expect(b).toHaveTextContent("Saving");
    await act(async () => finish());
    expect(b).toHaveTextContent("Saved");
  });
  it("shows controlled progress", () => {
    render(<StatusButton status="busy" progress={0.4} busyLabel="Uploading" />);
    expect(screen.getByRole("button")).toHaveTextContent("Uploading 40%");
  });
  it("ignores clicks while busy", () => {
    const onAction = vi.fn();
    render(<StatusButton status="busy" onAction={onAction} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onAction).not.toHaveBeenCalled();
  });
});

describe("CopyButton", () => {
  it("writes to the clipboard and confirms", () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.assign(navigator, { clipboard: { writeText } });
    const onCopy = vi.fn();
    render(<CopyButton value="abc" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button"));
    expect(writeText).toHaveBeenCalledWith("abc");
    expect(onCopy).toHaveBeenCalledWith("abc");
    expect(screen.getByRole("button")).toHaveTextContent("Copied");
  });
});

describe("QuantityStepper", () => {
  it("steps and disables at the limits", () => {
    const onValueChange = vi.fn();
    render(<QuantityStepper defaultValue={2} min={1} max={3} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "One more" }));
    expect(onValueChange).toHaveBeenCalledWith(3);
    expect(screen.getByRole("button", { name: "One more" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "One fewer" }));
    expect(screen.getByRole("group", { name: "Quantity" })).toHaveTextContent("2");
  });
});

describe("PressButton", () => {
  it("toggles and adds one to the count", () => {
    render(<PressButton aria-label="Like" icon={<i>o</i>} count={5} />);
    const b = screen.getByRole("button", { name: "Like" });
    expect(b).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-pressed", "true");
    expect(b).toHaveTextContent("6");
  });
});

describe("HoldButton", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance", "setTimeout", "clearTimeout"] }));
  afterEach(() => vi.useRealTimers());
  it("confirms after the full hold", () => {
    const onConfirm = vi.fn();
    render(<HoldButton duration={500} onConfirm={onConfirm}>Hold</HoldButton>);
    fireEvent.pointerDown(screen.getByRole("button"));
    act(() => void vi.advanceTimersByTime(700));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
  it("cancels when released early", () => {
    const onConfirm = vi.fn();
    render(<HoldButton duration={500} onConfirm={onConfirm}>Hold</HoldButton>);
    const b = screen.getByRole("button");
    fireEvent.pointerDown(b);
    act(() => void vi.advanceTimersByTime(200));
    fireEvent.pointerUp(b);
    act(() => void vi.advanceTimersByTime(800));
    expect(onConfirm).not.toHaveBeenCalled();
  });
});

describe("FlairButton", () => {
  it("applies the chosen look and shows the keycap shortcut", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<FlairButton ref={ref} flair="keycap" shortcut="K">Go</FlairButton>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current!.className).toContain("shadow-[0_2px_0_0");
    expect(screen.getByText("K")).toBeInTheDocument();
  });
});
