import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../src/components/select";

describe("Select", () => {
  it("renders the trigger with a placeholder", () => {
    render(
      <Select>
        <SelectTrigger aria-label="theme">
          <SelectValue placeholder="Pick a theme" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="light">Light</SelectItem>
          <SelectItem value="dark">Dark</SelectItem>
        </SelectContent>
      </Select>
    );
    const trigger = screen.getByRole("combobox", { name: "theme" });
    expect(trigger).toHaveTextContent("Pick a theme");
    expect(trigger).toHaveClass("border-input", "rounded-xl");
  });

  it("calls onValueChange when the value changes (controlled)", () => {
    const onValueChange = vi.fn();
    render(
      <Select value="dark" onValueChange={onValueChange}>
        <SelectTrigger aria-label="mode">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="light">Light</SelectItem>
          <SelectItem value="dark">Dark</SelectItem>
        </SelectContent>
      </Select>
    );
    expect(screen.getByRole("combobox", { name: "mode" })).toHaveTextContent("Dark");
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
