import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Input } from "../src/components/input";
import { Textarea } from "../src/components/textarea";
import { Label } from "../src/components/label";
import { Checkbox } from "../src/components/checkbox";

describe("Input", () => {
  it("marks the field invalid when hasError is set", () => {
    render(<Input hasError aria-label="email" />);
    const input = screen.getByLabelText("email");
    expect(input).toHaveClass("border-destructive");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("forwards native input props", () => {
    render(<Input aria-label="name" placeholder="Your name" defaultValue="Goat" />);
    expect(screen.getByLabelText("name")).toHaveValue("Goat");
  });
});

describe("Textarea", () => {
  it("renders and marks errors", () => {
    render(<Textarea hasError aria-label="bio" />);
    const textarea = screen.getByLabelText("bio");
    expect(textarea).toHaveAttribute("aria-invalid", "true");
  });
});

describe("Label", () => {
  it("associates with a control via htmlFor", () => {
    render(
      <>
        <Label htmlFor="field">Name</Label>
        <Input id="field" />
      </>
    );
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
  });
});

describe("Checkbox", () => {
  it("toggles checked state on click", () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="terms" onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole("checkbox", { name: "terms" });
    expect(checkbox).toHaveAttribute("data-state", "unchecked");
    fireEvent.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(checkbox).toHaveAttribute("data-state", "checked");
  });

  it("does not toggle when disabled", () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="locked" disabled onCheckedChange={onCheckedChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "locked" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});
