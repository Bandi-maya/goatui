import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RatingStars, NpsScale, EmojiRating, CounterTextarea, ComposeBox } from "../src";

describe("RatingStars", () => {
  it("sets a score on click, shows its word and reports it", () => {
    const onValueChange = vi.fn();
    render(<RatingStars onValueChange={onValueChange} />);
    expect(screen.getByText("Tap a star")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "4 of 5, Great" }));
    expect(onValueChange).toHaveBeenCalledWith(4);
    expect(screen.getByRole("radio", { name: "4 of 5, Great" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Great");
  });
  it("previews on hover and moves with arrow keys, Home and End", () => {
    render(<RatingStars defaultValue={2} />);
    fireEvent.mouseEnter(screen.getByRole("radio", { name: "5 of 5, Excellent" }));
    expect(screen.getByRole("status")).toHaveTextContent("Excellent");
    fireEvent.mouseLeave(screen.getByRole("radiogroup"));
    expect(screen.getByRole("status")).toHaveTextContent("Fair");
    const group = screen.getByRole("radiogroup");
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "3 of 5, Good" })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(group, { key: "End" });
    expect(screen.getByRole("radio", { name: "5 of 5, Excellent" })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(group, { key: "Home" });
    expect(screen.getByRole("radio", { name: "1 of 5, Poor" })).toHaveAttribute("aria-checked", "true");
  });
  it("ignores input when readOnly or disabled, supports max and a controlled value", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<RatingStars value={3} readOnly onValueChange={onValueChange} max={7} />);
    expect(screen.getAllByRole("radio")).toHaveLength(7);
    fireEvent.click(screen.getByRole("radio", { name: /^6 of 7/ }));
    expect(onValueChange).not.toHaveBeenCalled();
    rerender(<RatingStars value={3} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: /^5 of 5/ }));
    expect(onValueChange).toHaveBeenCalledWith(5);
    expect(screen.getByRole("radio", { name: /^3 of 5/ })).toHaveAttribute("aria-checked", "true");
    rerender(<RatingStars value={3} disabled onValueChange={onValueChange} />);
    expect(screen.getAllByRole("radio")[0]).toBeDisabled();
  });
  it("forwards ref and className", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<RatingStars ref={ref} className="custom" />);
    expect(ref.current).toHaveClass("custom");
  });
});

describe("NpsScale", () => {
  it("renders 0 to 10, picks a score and fills up to it", () => {
    const onValueChange = vi.fn();
    render(<NpsScale onValueChange={onValueChange} />);
    expect(screen.getAllByRole("radio")).toHaveLength(11);
    fireEvent.click(screen.getByRole("radio", { name: "9" }));
    expect(onValueChange).toHaveBeenCalledWith(9);
    expect(screen.getByRole("radio", { name: "3" }).className).toContain("bg-primary");
    expect(screen.getByRole("radio", { name: "10" }).className).not.toContain("bg-primary ");
  });
  it("starts on 0 with the keyboard and shows the end labels", () => {
    render(<NpsScale lowLabel="No" highLabel="Yes" />);
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "0" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("No")).toBeInTheDocument();
    expect(screen.getByText("Yes")).toBeInTheDocument();
  });
});

describe("EmojiRating", () => {
  it("selects a face and updates the caption", () => {
    const onValueChange = vi.fn();
    render(<EmojiRating onValueChange={onValueChange} />);
    expect(screen.getByText("Pick a face")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Good" }));
    expect(onValueChange).toHaveBeenCalledWith(4);
    expect(screen.getByRole("status")).toHaveTextContent("Good");
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Great" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("CounterTextarea", () => {
  it("counts down, warns near the limit and enforces maxLength", () => {
    const onValueChange = vi.fn();
    render(<CounterTextarea label="Bio" maxLength={30} onValueChange={onValueChange} />);
    expect(screen.getByText("30 characters left")).toBeInTheDocument();
    const ta = screen.getByLabelText("Bio");
    expect(ta).toHaveAttribute("maxlength", "30");
    fireEvent.change(ta, { target: { value: "hello world 12345" } });
    expect(onValueChange).toHaveBeenCalledWith("hello world 12345");
    expect(screen.getByText("13 characters left").className).toContain("text-destructive");
  });
  it("is controlled", () => {
    render(<CounterTextarea label="Note" maxLength={10} value="abc" />);
    expect(screen.getByText("7 characters left").className).toContain("text-destructive");
    expect(screen.getByLabelText("Note")).toHaveValue("abc");
  });
});

describe("ComposeBox", () => {
  it("sends on Enter, clears, and keeps Shift+Enter for new lines", () => {
    const onSend = vi.fn();
    render(<ComposeBox onSend={onSend} placeholder="Reply" />);
    const box = screen.getByLabelText("Reply");
    fireEvent.change(box, { target: { value: "  hi there  " } });
    fireEvent.keyDown(box, { key: "Enter", shiftKey: true });
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSend).toHaveBeenCalledWith("hi there");
    expect(box).toHaveValue("");
  });
  it("disables send when empty, sends from the button and forwards ref and onKeyDown", () => {
    const onSend = vi.fn();
    const onKeyDown = vi.fn();
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<ComposeBox ref={ref} onSend={onSend} onKeyDown={onKeyDown} />);
    const btn = screen.getByRole("button", { name: "Send" });
    expect(btn).toBeDisabled();
    fireEvent.change(ref.current!, { target: { value: "ok" } });
    expect(btn).toBeEnabled();
    fireEvent.keyDown(ref.current!, { key: "a" });
    expect(onKeyDown).toHaveBeenCalled();
    fireEvent.click(btn);
    expect(onSend).toHaveBeenCalledWith("ok");
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });
});
