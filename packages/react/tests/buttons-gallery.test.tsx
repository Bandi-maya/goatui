import "./pointer-polyfill";
import * as React from "react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CountdownUndoButton,
  DisabledReasonButton,
  IconExpandButton,
  IconToggleButton,
  InkSheenButton,
  InlineConfirmButton,
  LinkButton,
  MagneticButton,
  MultiSelectFilterButton,
  NotificationBellButton,
  PlayPauseButton,
  ReactionButton,
  SkipButton,
  UploadButton,
  ViewSwitch,
} from "../src";

describe("InkSheenButton", () => {
  it("renders, forwards ref and respects tone", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<InkSheenButton ref={ref} tone="outline">Go</InkSheenButton>);
    expect(ref.current).toHaveAttribute("data-tone", "outline");
    expect(ref.current).toHaveAttribute("type", "button");
  });
  it("merges className last", () => {
    render(<InkSheenButton className="rounded-none">Go</InkSheenButton>);
    expect(screen.getByRole("button").className).toContain("rounded-none");
    expect(screen.getByRole("button").className).not.toContain("rounded-xl");
  });
});

describe("PlayPauseButton", () => {
  it("toggles and reports", () => {
    const onPlayingChange = vi.fn();
    render(<PlayPauseButton onPlayingChange={onPlayingChange} />);
    const b = screen.getByRole("button", { name: "Play" });
    fireEvent.click(b);
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Pause" })).toHaveAttribute("aria-pressed", "true");
  });
  it("is controlled", () => {
    render(<PlayPauseButton playing />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
  });
});

describe("SkipButton", () => {
  it("labels by direction and fires click", () => {
    const onClick = vi.fn();
    render(<SkipButton direction="prev" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe("IconToggleButton", () => {
  it("toggles pressed and shows the tooltip text", () => {
    const onPressedChange = vi.fn();
    render(<IconToggleButton icon={<i />} label="Star item" onPressedChange={onPressedChange} />);
    const b = screen.getByRole("button", { name: "Star item" });
    expect(b).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(b);
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(b).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Star item", { selector: "span[role=presentation]" })).toBeInTheDocument();
  });
});

describe("CountdownUndoButton", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  it("commits after the countdown", () => {
    const onCommit = vi.fn();
    render(<CountdownUndoButton seconds={2} onCommit={onCommit}>Send</CountdownUndoButton>);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveTextContent("Undo");
    act(() => void vi.advanceTimersByTime(1000));
    act(() => void vi.advanceTimersByTime(1000));
    act(() => void vi.advanceTimersByTime(1000));
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button")).toHaveTextContent("Done");
  });
  it("undo cancels the commit", () => {
    const onCommit = vi.fn();
    const onUndo = vi.fn();
    render(<CountdownUndoButton seconds={3} onCommit={onCommit} onUndo={onUndo}>Send</CountdownUndoButton>);
    fireEvent.click(screen.getByRole("button"));
    fireEvent.click(screen.getByRole("button"));
    act(() => void vi.advanceTimersByTime(5000));
    expect(onUndo).toHaveBeenCalled();
    expect(onCommit).not.toHaveBeenCalled();
    expect(screen.getByRole("button")).toHaveTextContent("Send");
  });
});

describe("IconExpandButton", () => {
  it("is named by its label", () => {
    render(<IconExpandButton icon={<i />} label="New gallery" />);
    expect(screen.getByRole("button", { name: "New gallery" })).toBeInTheDocument();
  });
});


describe("MultiSelectFilterButton", () => {
  const options = [
    { value: "a", label: "Alpha" },
    { value: "b", label: "Beta" },
  ];
  it("selects options, shows a count and clears", () => {
    const onValueChange = vi.fn();
    render(<MultiSelectFilterButton label="Status" options={options} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Status/ }));
    fireEvent.click(screen.getByLabelText("Alpha"));
    fireEvent.click(screen.getByLabelText("Beta"));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
    expect(screen.getByRole("button", { name: /Status/ })).toHaveTextContent("2");
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });
  it("closes on Escape", () => {
    render(<MultiSelectFilterButton label="Status" options={options} />);
    const b = screen.getByRole("button", { name: /Status/ });
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(b, { key: "Escape" });
    expect(b).toHaveAttribute("aria-expanded", "false");
  });
});

describe("InlineConfirmButton", () => {
  it("needs a second press to confirm", () => {
    const onConfirm = vi.fn();
    render(<InlineConfirmButton onConfirm={onConfirm}>Delete</InlineConfirmButton>);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });
  it("cancel returns to the first state", () => {
    const onConfirm = vi.fn();
    render(<InlineConfirmButton onConfirm={onConfirm}>Delete</InlineConfirmButton>);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });
});

describe("NotificationBellButton", () => {
  it("puts the count in the accessible name and caps it", () => {
    const { rerender } = render(<NotificationBellButton count={3} />);
    expect(screen.getByRole("button", { name: "Notifications, 3 unread" })).toBeInTheDocument();
    rerender(<NotificationBellButton count={120} />);
    expect(screen.getByText("99+")).toBeInTheDocument();
    rerender(<NotificationBellButton />);
    expect(screen.getByRole("button", { name: "Notifications" })).toBeInTheDocument();
  });
});

describe("ViewSwitch", () => {
  it("switches on click and with arrow keys", () => {
    const onValueChange = vi.fn();
    render(<ViewSwitch onValueChange={onValueChange} />);
    const grid = screen.getByRole("radio", { name: "Grid view" });
    expect(grid).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("list");
    expect(screen.getByRole("radio", { name: "List view" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("ReactionButton", () => {
  it("opens the tray and picks a reaction", () => {
    const onValueChange = vi.fn();
    render(<ReactionButton onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "React" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /React ❤️/ }));
    expect(onValueChange).toHaveBeenCalledWith("❤️");
    expect(screen.getByRole("button", { name: "❤️" })).toBeInTheDocument();
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("LinkButton", () => {
  it("renders children and passes clicks", () => {
    const onClick = vi.fn();
    render(<LinkButton arrow="back" onClick={onClick}>Back</LinkButton>);
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe("UploadButton", () => {
  it("passes chosen files to onFiles", () => {
    const onFiles = vi.fn();
    render(<UploadButton onFiles={onFiles} />);
    const file = new File(["x"], "a.png", { type: "image/png" });
    fireEvent.change(screen.getByTestId("upload-input"), { target: { files: [file] } });
    expect(onFiles).toHaveBeenCalledWith([file]);
  });
  it("shows progress and blocks while uploading", () => {
    render(<UploadButton uploading progress={0.5} />);
    const b = screen.getByRole("button");
    expect(b).toBeDisabled();
    expect(b).toHaveTextContent("Uploading 50%");
    expect(b).toHaveAttribute("aria-busy", "true");
  });
});

describe("DisabledReasonButton", () => {
  it("blocks clicks and exposes the reason", () => {
    const onClick = vi.fn();
    render(<DisabledReasonButton reason="Add a photo" onClick={onClick}>Publish</DisabledReasonButton>);
    const b = screen.getByRole("button", { name: "Publish" });
    fireEvent.click(b);
    expect(onClick).not.toHaveBeenCalled();
    expect(b).toHaveAttribute("aria-disabled", "true");
    expect(b).toHaveAccessibleDescription("Add a photo");
  });
  it("works normally without a reason", () => {
    const onClick = vi.fn();
    render(<DisabledReasonButton onClick={onClick}>Publish</DisabledReasonButton>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalled();
  });
});
