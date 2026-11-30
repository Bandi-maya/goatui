import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlassSidebarNav, GlassStepper } from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,");
});

describe("GlassSidebarNav", () => {
  it("selects items and reports it", async () => {
    const onValueChange = vi.fn();
    render(<GlassSidebarNav items={[{ id: "a", label: "Dashboard" }, { id: "b", label: "Components", badge: "44" }]} defaultValue="b" onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: /Components/ })).toHaveAttribute("aria-current", "page");
    await userEvent.click(screen.getByRole("button", { name: /Dashboard/ }));
    expect(onValueChange).toHaveBeenCalledWith("a");
    expect(screen.getByRole("button", { name: /Dashboard/ })).toHaveAttribute("aria-current", "page");
  });
});

describe("GlassStepper", () => {
  it("steps with Back and Next within bounds", async () => {
    const onStepChange = vi.fn();
    render(<GlassStepper steps={["Copy", "Verify", "Ship"]} onStepChange={onStepChange} />);
    const back = screen.getByRole("button", { name: "Back" });
    const next = screen.getByRole("button", { name: "Next" });
    expect(back).toBeDisabled();
    await userEvent.click(next);
    expect(onStepChange).toHaveBeenLastCalledWith(1);
    expect(screen.getByText("Verify").closest("li")).toHaveAttribute("aria-current", "step");
    await userEvent.click(next);
    expect(next).toBeDisabled();
    await userEvent.click(back);
    expect(onStepChange).toHaveBeenLastCalledWith(1);
  });
});
