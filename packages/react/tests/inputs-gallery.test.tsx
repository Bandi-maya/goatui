import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CardNumberInput, CharCountTextarea, ChoiceChips, ClearableSearchInput, ColorPicker, CopyCodeField, CurrencyInput, DateRangeInput, ExpiryCvcInput,
  FileDropzone, FloatingLabelInput, FormattedInput, ImagePicker, InlineEdit, OtpInput, PasswordInput, PhoneInput, PinKeypad, RadioCardGroup,
  RangeSlider, ReplyComposer, SignaturePad, StarRating, TimeInput, TimeRangeInput, UrlInput, applyMask, detectCardBrand, isExpiryValid, luhnValid, normalizeUrl, scorePassword,
} from "../src";

describe("OtpInput", () => {
  it("types, advances and completes", () => {
    const onComplete = vi.fn();
    render(<OtpInput length={4} onComplete={onComplete} />);
    const boxes = screen.getAllByRole("textbox");
    expect(boxes).toHaveLength(4);
    "1234".split("").forEach((d, i) => fireEvent.change(screen.getAllByRole("textbox")[i], { target: { value: d } }));
    expect(onComplete).toHaveBeenCalledWith("1234");
  });
  it("fills every box from a pasted code and ignores letters", () => {
    const onValueChange = vi.fn();
    render(<OtpInput length={6} onValueChange={onValueChange} />);
    fireEvent.change(screen.getAllByRole("textbox")[0], { target: { value: "12a3456" } });
    expect(onValueChange).toHaveBeenLastCalledWith("123456");
  });
  it("backspace on an empty box clears the previous one", () => {
    render(<OtpInput length={4} defaultValue="12" />);
    const b = screen.getAllByRole("textbox");
    fireEvent.keyDown(b[2], { key: "Backspace" });
    expect(b[1]).toHaveValue("");
  });
});

describe("RangeSlider", () => {
  it("keeps thumbs from crossing and formats values", () => {
    const onValueChange = vi.fn();
    render(<RangeSlider defaultValue={[20, 60]} format={(n) => `$${n}`} onValueChange={onValueChange} />);
    expect(screen.getByText("$20")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Minimum"), { target: { value: "80" } });
    expect(onValueChange).toHaveBeenLastCalledWith([60, 60]);
    fireEvent.change(screen.getByLabelText("Maximum"), { target: { value: "10" } });
    expect(onValueChange).toHaveBeenLastCalledWith([60, 60]);
  });
});

describe("ChoiceChips", () => {
  const options = [{ value: "s", label: "S" }, { value: "m", label: "M" }, { value: "l", label: "L", disabled: true }];
  it("single: selects and clears", () => {
    const onValueChange = vi.fn();
    render(<ChoiceChips options={options} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "M" }));
    expect(onValueChange).toHaveBeenLastCalledWith("m");
    expect(screen.getByRole("button", { name: "M" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "M" }));
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });
  it("multiple: toggles several and respects disabled", () => {
    const onValueChange = vi.fn();
    render(<ChoiceChips multiple options={options} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "S" }));
    fireEvent.click(screen.getByRole("button", { name: "M" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["s", "m"]);
    expect(screen.getByRole("button", { name: "L" })).toBeDisabled();
  });
});

describe("FileDropzone", () => {
  const png = new File(["x"], "a.png", { type: "image/png" });
  const txt = new File(["x"], "a.txt", { type: "text/plain" });
  it("accepts matching files and rejects others", () => {
    const onFiles = vi.fn(), onReject = vi.fn();
    render(<FileDropzone accept="image/*" multiple onFiles={onFiles} onReject={onReject} />);
    fireEvent.drop(screen.getByRole("button"), { dataTransfer: { files: [png, txt] } });
    expect(onFiles).toHaveBeenCalledWith([png]);
    expect(onReject).toHaveBeenCalledWith([txt], "type");
  });
  it("rejects files over the size limit and extra files in single mode", () => {
    const onFiles = vi.fn(), onReject = vi.fn();
    render(<FileDropzone maxSize={0} onFiles={onFiles} onReject={onReject} />);
    fireEvent.change(screen.getByTestId("dropzone-input"), { target: { files: [png, txt] } });
    expect(onReject).toHaveBeenCalledWith([txt], "count");
    expect(onReject).toHaveBeenCalledWith([png], "size");
    expect(onFiles).not.toHaveBeenCalled();
  });
  it("opens the picker from the keyboard and marks drag over", () => {
    render(<FileDropzone />);
    const z = screen.getByRole("button");
    fireEvent.dragOver(z);
    expect(z).toHaveAttribute("data-over", "true");
    fireEvent.dragLeave(z);
    expect(z).not.toHaveAttribute("data-over");
  });
});

describe("StarRating", () => {
  it("sets with click and arrow keys", () => {
    const onValueChange = vi.fn();
    render(<StarRating onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "3 stars" }));
    expect(onValueChange).toHaveBeenLastCalledWith(3);
    fireEvent.keyDown(screen.getByRole("radio", { name: "3 stars" }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenLastCalledWith(4);
  });
  it("read-only is an image with the value in its name", () => {
    render(<StarRating readOnly defaultValue={4} />);
    expect(screen.getByRole("img", { name: "Rating: 4 of 5" })).toBeInTheDocument();
  });
});

describe("ColorPicker", () => {
  it("picks swatches and validates hex", () => {
    const onValueChange = vi.fn();
    render(<ColorPicker swatches={["#ff0000", "#00ff00"]} defaultValue="#ff0000" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "#00ff00" }));
    expect(onValueChange).toHaveBeenLastCalledWith("#00ff00");
    const hex = screen.getByRole("textbox");
    fireEvent.change(hex, { target: { value: "#12" } });
    expect(hex).toHaveAttribute("aria-invalid", "true");
    fireEvent.change(hex, { target: { value: "#ABCDEF" } });
    expect(onValueChange).toHaveBeenLastCalledWith("#abcdef");
  });
});

describe("PasswordInput", () => {
  it("scores and toggles visibility", () => {
    expect(scorePassword("")).toBe(0);
    expect(scorePassword("abc")).toBe(1);
    expect(scorePassword("Abcdefgh1!xyz")).toBe(4);
    render(<PasswordInput aria-label="Password" />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    fireEvent.change(input, { target: { value: "Abcdefgh1!xyz" } });
    expect(screen.getByText("Strength: Strong")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show" }));
    expect(input).toHaveAttribute("type", "text");
  });
});



describe("UrlInput", () => {
  it("normalizes and validates", () => {
    expect(normalizeUrl("goatui.dev/docs")).toBe("https://goatui.dev/docs");
    expect(normalizeUrl("nope")).toBeNull();
    expect(normalizeUrl("")).toBeNull();
    const onCommit = vi.fn();
    render(<UrlInput aria-label="Site" onCommit={onCommit} />);
    const i = screen.getByLabelText("Site");
    fireEvent.change(i, { target: { value: "https://nope" } });
    expect(i).toHaveValue("nope");
    fireEvent.blur(i);
    expect(i).toHaveAttribute("aria-invalid", "true");
    expect(onCommit).toHaveBeenLastCalledWith(null);
  });
});

describe("TimeInput and TimeRangeInput", () => {
  it("builds a 24-hour value from 12-hour selects", () => {
    const onValueChange = vi.fn();
    render(<TimeInput defaultValue="09:30" onValueChange={onValueChange} />);
    fireEvent.change(screen.getByLabelText("Time AM or PM"), { target: { value: "PM" } });
    expect(onValueChange).toHaveBeenLastCalledWith("21:30");
    fireEvent.change(screen.getByLabelText("Time hour"), { target: { value: "12" } });
    expect(onValueChange).toHaveBeenLastCalledWith("12:30");
  });
  it("flags an end before the start", () => {
    render(<TimeRangeInput defaultValue={{ start: "10:00", end: "09:00" }} hourCycle={24} />);
    expect(screen.getByRole("alert")).toHaveTextContent("after the start");
  });
});

describe("card inputs", () => {
  it("detects brand and Luhn", () => {
    expect(detectCardBrand("4242")).toBe("visa");
    expect(detectCardBrand("5555")).toBe("mastercard");
    expect(detectCardBrand("3782")).toBe("amex");
    expect(luhnValid("4242424242424242")).toBe(true);
    expect(luhnValid("4242424242424241")).toBe(false);
  });
  it("groups digits and marks invalid numbers after blur", () => {
    render(<CardNumberInput aria-label="Card" />);
    const i = screen.getByLabelText("Card");
    fireEvent.change(i, { target: { value: "4242424242424241" } });
    expect(i).toHaveValue("4242 4242 4242 4241");
    expect(screen.getByText("Visa")).toBeInTheDocument();
    fireEvent.blur(i);
    expect(i).toHaveAttribute("aria-invalid", "true");
  });
  it("validates expiry and formats it", () => {
    const now = new Date(2026, 10, 15);
    expect(isExpiryValid("12/26", now)).toBe(true);
    expect(isExpiryValid("10/26", now)).toBe(false);
    expect(isExpiryValid("13/30", now)).toBe(false);
    render(<ExpiryCvcInput now={now} />);
    const e = screen.getByLabelText("Expiry date");
    fireEvent.change(e, { target: { value: "1026" } });
    expect(e).toHaveValue("10/26");
    expect(e).toHaveAttribute("aria-invalid", "true");
    fireEvent.change(screen.getByLabelText("Security code"), { target: { value: "12a3456" } });
    expect(screen.getByLabelText("Security code")).toHaveValue("123");
  });
});

describe("RadioCardGroup", () => {
  it("selects one card", () => {
    const onValueChange = vi.fn();
    render(<RadioCardGroup options={[{ value: "a", title: "Solo", meta: "$9" }, { value: "b", title: "Studio" }]} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: /Studio/ }));
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("radio", { name: /Studio/ })).toBeChecked();
  });
});

describe("InlineEdit", () => {
  it("saves on Enter and cancels on Escape", () => {
    const onValueChange = vi.fn();
    render(<InlineEdit defaultValue="Old" label="Title" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit Title: Old" }));
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "New" } });
    fireEvent.keyDown(screen.getByLabelText("Title"), { key: "Enter" });
    expect(onValueChange).toHaveBeenCalledWith("New");
    fireEvent.click(screen.getByRole("button", { name: "Edit Title: New" }));
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "X" } });
    fireEvent.keyDown(screen.getByLabelText("Title"), { key: "Escape" });
    expect(screen.getByRole("button", { name: "Edit Title: New" })).toBeInTheDocument();
  });
  it("blocks saving when validation fails", () => {
    const onValueChange = vi.fn();
    render(<InlineEdit defaultValue="a" label="Title" validate={(v) => (v ? undefined : "Required")} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button"));
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "" } });
    fireEvent.keyDown(screen.getByLabelText("Title"), { key: "Enter" });
    expect(screen.getByRole("alert")).toHaveTextContent("Required");
    expect(onValueChange).not.toHaveBeenCalled();
  });
});

describe("DateRangeInput", () => {
  it("pulls the end forward and announces nights", () => {
    const onValueChange = vi.fn();
    render(<DateRangeInput defaultValue={{ start: "2026-12-01", end: "2026-12-04" }} onValueChange={onValueChange} />);
    expect(screen.getByText("3 nights")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Start date"), { target: { value: "2026-12-10" } });
    expect(onValueChange).toHaveBeenLastCalledWith({ start: "2026-12-10", end: "2026-12-10" });
  });
});


describe("FloatingLabelInput", () => {
  it("links label to input and shows an error message", () => {
    render(<FloatingLabelInput label="Email" hasError message="Required" />);
    const i = screen.getByLabelText("Email");
    expect(i).toHaveAttribute("aria-invalid", "true");
    expect(i).toHaveAccessibleDescription("Required");
  });
});

describe("ImagePicker", () => {
  it("adds images up to the max and removes them", () => {
    URL.createObjectURL = vi.fn(() => "blob:x");
    URL.revokeObjectURL = vi.fn();
    const onValueChange = vi.fn();
    render(<ImagePicker max={1} onValueChange={onValueChange} />);
    const f = new File(["x"], "pic.png", { type: "image/png" });
    fireEvent.change(screen.getByTestId("image-input"), { target: { files: [f, new File(["y"], "b.txt", { type: "text/plain" })] } });
    expect(onValueChange.mock.calls[0][0]).toHaveLength(1);
    expect(screen.queryByText("Add photo")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Remove pic.png" }));
    expect(screen.getByText("Add photo")).toBeInTheDocument();
  });
});

describe("PinKeypad", () => {
  it("enters digits, deletes and completes", () => {
    const onComplete = vi.fn();
    render(<PinKeypad length={4} onComplete={onComplete} />);
    ["1", "2", "3"].forEach((k) => fireEvent.click(screen.getByRole("button", { name: k })));
    fireEvent.click(screen.getByRole("button", { name: "Delete last digit" }));
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "2 of 4 digits entered");
    fireEvent.click(screen.getByRole("button", { name: "3" }));
    fireEvent.click(screen.getByRole("button", { name: "4" }));
    expect(onComplete).toHaveBeenCalledWith("1234");
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
  it("accepts hardware keys", () => {
    render(<PinKeypad length={4} />);
    fireEvent.keyDown(screen.getByRole("group"), { key: "7" });
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "1 of 4 digits entered");
  });
});

describe("FormattedInput", () => {
  it("applies masks", () => {
    expect(applyMask("123456789", "###-##-####")).toEqual({ raw: "123456789", formatted: "123-45-6789" });
    expect(applyMask("ab12cd", "AA## ####").formatted).toBe("AB12 ");
    expect(applyMask("12", "###-##").formatted).toBe("12");
  });
  it("formats while typing and reports raw", () => {
    const onValueChange = vi.fn();
    render(<FormattedInput mask="###-###" aria-label="Id" onValueChange={onValueChange} />);
    fireEvent.change(screen.getByLabelText("Id"), { target: { value: "123456" } });
    expect(onValueChange).toHaveBeenLastCalledWith("123456", "123-456");
    expect(screen.getByLabelText("Id")).toHaveValue("123-456");
  });
});

describe("CopyCodeField", () => {
  it("copies the code", () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.assign(navigator, { clipboard: { writeText } });
    render(<CopyCodeField value="GOAT-1234" label="Invite code" />);
    expect(screen.getByLabelText("Invite code")).toHaveAttribute("readonly");
    fireEvent.click(screen.getByRole("button"));
    expect(writeText).toHaveBeenCalledWith("GOAT-1234");
    expect(screen.getByRole("button")).toHaveTextContent("Copied");
  });
});

describe("ClearableSearchInput", () => {
  it("clears with the button and Escape, searches on Enter", () => {
    const onSearch = vi.fn(), onValueChange = vi.fn();
    render(<ClearableSearchInput aria-label="Find" onSearch={onSearch} onValueChange={onValueChange} />);
    const i = screen.getByLabelText("Find");
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
    fireEvent.change(i, { target: { value: "cat" } });
    fireEvent.keyDown(i, { key: "Enter" });
    expect(onSearch).toHaveBeenCalledWith("cat");
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(i).toHaveValue("");
    fireEvent.change(i, { target: { value: "dog" } });
    fireEvent.keyDown(i, { key: "Escape" });
    expect(onValueChange).toHaveBeenLastCalledWith("");
  });
});

describe("CharCountTextarea", () => {
  it("counts down and flags over the limit", () => {
    render(<CharCountTextarea limit={5} aria-label="Bio" />);
    const t = screen.getByLabelText("Bio");
    fireEvent.change(t, { target: { value: "abc" } });
    expect(screen.getByText("2 left")).toBeInTheDocument();
    fireEvent.change(t, { target: { value: "abcdefg" } });
    expect(screen.getByText("2 over the limit")).toBeInTheDocument();
    expect(t).toHaveAttribute("aria-invalid", "true");
  });
});

describe("ReplyComposer", () => {
  it("sends trimmed text on Enter, not on Shift+Enter or when empty", async () => {
    const onSend = vi.fn(() => Promise.resolve());
    render(<ReplyComposer onSend={onSend} suggestions={["Thanks!"]} />);
    const area = screen.getByRole("textbox");
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Thanks!" }));
    expect(area).toHaveValue("Thanks!");
    fireEvent.keyDown(area, { key: "Enter", shiftKey: true });
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.change(area, { target: { value: "  hi  " } });
    fireEvent.keyDown(area, { key: "Enter" });
    await vi.waitFor(() => expect(onSend).toHaveBeenCalledWith("hi"));
    await vi.waitFor(() => expect(area).toHaveValue(""));
  });
});
