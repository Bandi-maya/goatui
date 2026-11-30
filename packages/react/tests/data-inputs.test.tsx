import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TagInput } from "../src/components/tag-input";
import { RichTextToolbar } from "../src/components/rich-text-toolbar";
import { ColorInput } from "../src/components/color-input";
import { RangeSliderInput } from "../src/components/range-slider-input";
import { VerificationCodeInput } from "../src/components/verification-code-input";
import { PhoneInput } from "../src/components/phone-input";
import { CurrencyInput } from "../src/components/currency-input";
import { GroupedCombobox } from "../src/components/grouped-combobox";
import { InlineEditText } from "../src/components/inline-edit-text";
import { RatingStarsInput } from "../src/components/rating-stars-input";
import { ToggleGroup } from "../src/components/toggle-group";

describe("data input extras set", () => {
  it("TagInput adds, removes and suggests", () => {
    const onChange = vi.fn();
    render(<TagInput onChange={onChange} />);
    const input = screen.getByLabelText("Tags");
    fireEvent.change(input, { target: { value: "Motion" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenLastCalledWith(["Design", "Motion"]);
    fireEvent.click(screen.getByLabelText("Remove Design"));
    expect(onChange).toHaveBeenLastCalledWith(["Motion"]);
  });
  it("RichTextToolbar toggles actions and reports them", () => {
    const onAction = vi.fn();
    render(<RichTextToolbar onAction={onAction} />);
    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(bold);
    expect(bold.getAttribute("aria-pressed")).toBe("true");
    expect(onAction).toHaveBeenCalledWith("bold");
  });
  it("ColorInput accepts a hex and rejects junk", () => {
    const onChange = vi.fn();
    render(<ColorInput onChange={onChange} />);
    const input = screen.getByLabelText("Colour");
    fireEvent.change(input, { target: { value: "#8a2e2e" } });
    expect(onChange).toHaveBeenLastCalledWith("#8a2e2e");
    fireEvent.change(input, { target: { value: "xyz" } });
    expect(screen.getByRole("alert")).toBeTruthy();
  });
  it("RangeSliderInput moves both thumbs in order", () => {
    const onChange = vi.fn();
    render(<RangeSliderInput onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Range minimum"), { target: { value: "90" } });
    expect(onChange).toHaveBeenLastCalledWith([80, 80]);
    fireEvent.change(screen.getByLabelText("Range maximum"), { target: { value: "10" } });
    expect(onChange).toHaveBeenLastCalledWith([80, 80]);
  });
  it("VerificationCodeInput fills digits and completes", () => {
    const onComplete = vi.fn();
    render(<VerificationCodeInput length={4} onComplete={onComplete} />);
    fireEvent.paste(screen.getByLabelText("Digit 1 of 4"), { clipboardData: { getData: () => "1234" } });
    expect(onComplete).toHaveBeenCalledWith("1234");
  });
  it("PhoneInput builds an e164-ish value", () => {
    const onChange = vi.fn();
    render(<PhoneInput onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "98765 43210" } });
    expect(onChange).toHaveBeenLastCalledWith("+919876543210");
  });
  it("CurrencyInput parses digits and formats on blur", () => {
    const onChange = vi.fn();
    render(<CurrencyInput onChange={onChange} />);
    const input = screen.getByLabelText("Amount in INR");
    fireEvent.change(input, { target: { value: "12,500" } });
    expect(onChange).toHaveBeenLastCalledWith(12500, "INR");
    fireEvent.blur(input);
    expect((input as HTMLInputElement).value).toBe("12,500");
  });
  it("GroupedCombobox filters groups and selects", () => {
    const onChange = vi.fn();
    render(<GroupedCombobox onChange={onChange} />);
    const box = screen.getByRole("combobox");
    fireEvent.focus(box);
    fireEvent.change(box, { target: { value: "pun" } });
    fireEvent.click(screen.getByRole("option", { name: "Pune" }));
    expect(onChange).toHaveBeenCalledWith("Pune");
  });
  it("InlineEditText edits on click and saves on Enter", () => {
    const onChange = vi.fn();
    render(<InlineEditText onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Edit:/ }));
    const input = screen.getByLabelText("Edit text");
    fireEvent.change(input, { target: { value: "New name" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("New name");
  });
  it("RatingStarsInput sets and clears", () => {
    const onChange = vi.fn();
    render(<RatingStarsInput onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "3 stars" }));
    expect(onChange).toHaveBeenLastCalledWith(3);
    fireEvent.click(screen.getByRole("radio", { name: "3 stars" }));
    expect(onChange).toHaveBeenLastCalledWith(0);
  });
});
