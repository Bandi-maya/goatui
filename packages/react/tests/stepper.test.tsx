import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Stepper, StepWizard } from "../src";

const steps = [{ id: "a", label: "Cart" }, { id: "b", label: "Shipping", optional: true }, { id: "c", label: "Pay", error: true }, { id: "d", label: "Done" }];

describe("Stepper", () => {
  it("marks the current step and reports clicks on reachable steps", () => {
    const onCurrentChange = vi.fn();
    render(<Stepper steps={steps} defaultCurrent={2} onCurrentChange={onCurrentChange} />);
    expect(screen.getByRole("button", { name: /Pay/ })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: /Cart/ }));
    expect(onCurrentChange).toHaveBeenCalledWith(0);
    expect(screen.getByRole("button", { name: /Cart/ })).toHaveAttribute("aria-current", "step");
  });
  it("blocks later steps when linear and allows them when not", () => {
    const { rerender } = render(<Stepper steps={steps} defaultCurrent={0} />);
    expect(screen.getByRole("button", { name: /Done/ })).toBeDisabled();
    rerender(<Stepper steps={steps} defaultCurrent={0} linear={false} />);
    expect(screen.getByRole("button", { name: /Done/ })).toBeEnabled();
  });
  it("is controlled, clamps current and honours readOnly", () => {
    const onCurrentChange = vi.fn();
    render(<Stepper steps={steps} current={99} onCurrentChange={onCurrentChange} readOnly />);
    expect(screen.getByRole("button", { name: /Done/ })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: /Cart/ }));
    expect(onCurrentChange).not.toHaveBeenCalled();
  });
  it("shows optional text and works vertically with ref and className", () => {
    const ref = React.createRef<HTMLElement>();
    render(<Stepper ref={ref} steps={steps} orientation="vertical" className="custom" />);
    expect(screen.getByText("Optional")).toBeInTheDocument();
    expect(ref.current).toHaveClass("custom");
  });
});

describe("StepWizard", () => {
  const ws = [
    { id: "a", label: "Account", content: <p>Account form</p>, canAdvance: false },
    { id: "b", label: "Plan", content: <p>Plan form</p> },
  ];
  it("keeps Next disabled until the step can advance, then finishes", () => {
    const onComplete = vi.fn();
    const { rerender } = render(<StepWizard steps={ws} onComplete={onComplete} />);
    expect(screen.getByText("Account form")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Next/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Back/ })).toBeDisabled();
    rerender(<StepWizard steps={[{ ...ws[0], canAdvance: true }, ws[1]]} onComplete={onComplete} />);
    fireEvent.click(screen.getByRole("button", { name: /Next/ }));
    expect(screen.getByText("Plan form")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Finish/ }));
    expect(onComplete).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /Back/ }));
    expect(screen.getByText("Account form")).toBeInTheDocument();
  });
  it("supports controlled current and custom labels", () => {
    const onCurrentChange = vi.fn();
    render(<StepWizard steps={ws.map((s) => ({ ...s, canAdvance: true }))} current={0} onCurrentChange={onCurrentChange} nextLabel="Continue" />);
    fireEvent.click(screen.getByRole("button", { name: /Continue/ }));
    expect(onCurrentChange).toHaveBeenCalledWith(1);
    expect(screen.getByText("Account form")).toBeInTheDocument();
  });
});
