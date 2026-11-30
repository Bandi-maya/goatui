import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchSelect, StepperSelect, WheelSelect, SplitButton, CardCarouselSelect, FanSelect, StopSlider } from "../src";

const roles = [
  { value: "owner", label: "Owner", hint: "Full access", group: "Staff" },
  { value: "editor", label: "Editor", group: "Staff" },
  { value: "viewer", label: "Viewer", group: "Guests" },
];

describe("SearchSelect", () => {
  it("opens, filters, picks and closes", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<SearchSelect label="Role" options={roles} defaultValue="editor" onValueChange={fn} />);
    const trigger = screen.getByRole("combobox", { name: "Role" });
    expect(trigger).toHaveTextContent("Editor");
    await user.click(trigger);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByText("Guests")).toBeInTheDocument();
    await user.type(screen.getByRole("textbox"), "view");
    expect(screen.queryByRole("option", { name: /Owner/ })).toBeNull();
    await user.click(screen.getByRole("option", { name: /Viewer/ }));
    expect(fn).toHaveBeenCalledWith("viewer");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(trigger).toHaveTextContent("Viewer");
  });
  it("shows empty text and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<SearchSelect options={roles} />);
    await user.click(screen.getByRole("combobox"));
    await user.type(screen.getByRole("textbox"), "zzz");
    expect(screen.getByText("No matches")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  });
  it("supports keyboard selection", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<SearchSelect options={roles} searchable={false} defaultValue="owner" onValueChange={fn} />);
    screen.getByRole("combobox").focus();
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(fn).toHaveBeenCalledWith("editor");
  });
});

describe("StepperSelect", () => {
  it("steps and loops", () => {
    const fn = vi.fn();
    render(<StepperSelect aria-label="Shoot" options={["A", "B", "C"]} defaultValue="C" onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(fn).toHaveBeenLastCalledWith("A");
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(fn).toHaveBeenLastCalledWith("C");
  });
  it("stops at the ends when loop is false", () => {
    render(<StepperSelect aria-label="x" options={["A", "B"]} loop={false} />);
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  });
});

describe("WheelSelect", () => {
  it("picks on click and marks the selected option", () => {
    const fn = vi.fn();
    render(<WheelSelect aria-label="Time" options={["6", "7", "8"]} defaultValue="6" onValueChange={fn} />);
    expect(screen.getByRole("option", { name: "6" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("option", { name: "8" }));
    expect(fn).toHaveBeenCalledWith("8");
  });
});

describe("SplitButton", () => {
  it("runs the current action and changes it from the menu", async () => {
    const user = userEvent.setup();
    const act = vi.fn();
    render(<SplitButton options={["Send gallery", "Send invoice"]} onAction={act} />);
    await user.click(screen.getByRole("button", { name: "Send gallery" }));
    expect(act).toHaveBeenCalledWith("Send gallery");
    await user.click(screen.getByRole("button", { name: "Choose action" }));
    await user.click(screen.getByRole("menuitemradio", { name: "Send invoice" }));
    expect(screen.getByRole("button", { name: "Send invoice" })).toBeInTheDocument();
  });
});

describe("CardCarouselSelect", () => {
  it("selects a card and moves with arrow keys", () => {
    const fn = vi.fn();
    render(<CardCarouselSelect aria-label="Plan" options={[{ value: "a", title: "Solo" }, { value: "b", title: "Studio", description: "10" }]} defaultValue="a" onValueChange={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: /Studio/ }));
    expect(fn).toHaveBeenLastCalledWith("b");
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowLeft" });
    expect(fn).toHaveBeenLastCalledWith("a");
  });
});

describe("FanSelect", () => {
  it("opens and picks", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<FanSelect options={["Day", "Week"]} defaultValue="Day" onValueChange={fn} />);
    const toggle = screen.getByRole("button", { name: "Day", hidden: false });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("button", { name: "Week" }));
    expect(fn).toHaveBeenCalledWith("Week");
  });
});

describe("StopSlider", () => {
  it("steps with arrow keys and exposes slider values", () => {
    const fn = vi.fn();
    render(<StopSlider aria-label="Status" stops={["Draft", "Review", "Done"]} onValueChange={fn} />);
    const s = screen.getByRole("slider", { name: "Status" });
    expect(s).toHaveAttribute("aria-valuetext", "Draft");
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(fn).toHaveBeenCalledWith("Review");
    expect(s).toHaveAttribute("aria-valuenow", "1");
  });
});
