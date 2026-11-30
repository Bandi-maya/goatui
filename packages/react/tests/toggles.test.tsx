import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Switch } from "../src/components/switch";
import { Toggle } from "../src/components/toggle";
import { RadioGroup, RadioGroupItem } from "../src/components/radio-group";

describe("Switch", () => {
  it("toggles on click", () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="notifications" onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole("switch", { name: "notifications" });
    expect(sw).toHaveAttribute("data-state", "unchecked");
    fireEvent.click(sw);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(sw).toHaveAttribute("data-state", "checked");
  });
});

describe("Toggle", () => {
  it("toggles pressed state", () => {
    render(<Toggle aria-label="bold">B</Toggle>);
    const toggle = screen.getByRole("button", { name: "bold" });
    expect(toggle).toHaveAttribute("data-state", "off");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("data-state", "on");
  });

  it("applies outline variant and small size", () => {
    render(
      <Toggle variant="outline" size="sm" aria-label="italic">
        I
      </Toggle>
    );
    expect(screen.getByRole("button", { name: "italic" })).toHaveClass("border", "h-8.5");
  });
});

describe("RadioGroup", () => {
  it("selects one option", () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="plan" onValueChange={onValueChange}>
        <RadioGroupItem value="free" aria-label="free" />
        <RadioGroupItem value="pro" aria-label="pro" />
      </RadioGroup>
    );
    fireEvent.click(screen.getByLabelText("pro"));
    expect(onValueChange).toHaveBeenCalledWith("pro");
    expect(screen.getByLabelText("pro")).toHaveAttribute("data-state", "checked");
    expect(screen.getByLabelText("free")).toHaveAttribute("data-state", "unchecked");
  });
});
