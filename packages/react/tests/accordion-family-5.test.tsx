import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TracklistAccordion } from "../src/components/tracklist-accordion";
import { FilesAccordion } from "../src/components/files-accordion";
import { RecipeAccordion, formatClock } from "../src/components/recipe-accordion";
import { SpecSheetAccordion } from "../src/components/spec-sheet-accordion";
import { MasterDetailAccordion } from "../src/components/master-detail-accordion";

describe("TracklistAccordion", () => {
  const tracks = [
    { value: "a", title: "Dawn", artist: "Nova", length: "3:42" },
    { value: "b", title: "Dusk", artist: "Nova", length: "4:01" },
  ];
  it("plays one track at a time and pauses it again", async () => {
    const onValueChange = vi.fn();
    render(<TracklistAccordion tracks={tracks} onValueChange={onValueChange} />);
    const dawn = screen.getByRole("button", { name: "Play Dawn by Nova" });
    await userEvent.click(dawn);
    expect(onValueChange).toHaveBeenLastCalledWith("a");
    expect(screen.getByRole("button", { name: "Pause Dawn by Nova" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Play Dusk by Nova" }));
    expect(screen.getByRole("button", { name: "Play Dawn by Nova" })).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(screen.getByRole("button", { name: "Pause Dusk by Nova" }));
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });
  it("starts from defaultValue", () => {
    render(<TracklistAccordion tracks={tracks} defaultValue="b" />);
    expect(screen.getByRole("button", { name: "Pause Dusk by Nova" })).toBeInTheDocument();
  });
});

describe("FilesAccordion", () => {
  const folders = [{ value: "d", name: "Designs", size: "12 MB", files: [{ name: "hero.png", size: "2 MB", icon: "image" as const }] }];
  it("opens a folder and reports file presses", async () => {
    const onFileSelect = vi.fn();
    render(<FilesAccordion folders={folders} onFileSelect={onFileSelect} />);
    expect(screen.queryByText("hero.png")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Designs/ }));
    await userEvent.click(screen.getByRole("button", { name: /hero.png/ }));
    expect(onFileSelect).toHaveBeenCalledWith(folders[0].files[0], folders[0]);
  });
});

describe("RecipeAccordion", () => {
  afterEach(() => vi.useRealTimers());
  const steps = [
    { value: "p", title: "Prep", seconds: 3, content: "Chop." },
    { value: "c", title: "Cook", seconds: 120, content: "Sizzle." },
  ];
  it("formats clock values", () => {
    expect(formatClock(75)).toBe("1:15");
    expect(formatClock(0)).toBe("0:00");
    expect(formatClock(-4)).toBe("0:00");
  });
  it("opens the next step when one is checked off", async () => {
    const onStepDone = vi.fn();
    render(<RecipeAccordion steps={steps} onStepDone={onStepDone} />);
    expect(screen.getByRole("button", { name: /Prep/ })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("checkbox", { name: "Mark Prep done" }));
    expect(onStepDone).toHaveBeenCalledWith("p");
    expect(screen.getByRole("checkbox", { name: "Mark Prep done" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("button", { name: /Cook/ })).toHaveAttribute("aria-expanded", "true");
  });
  it("counts down and completes the step when the timer runs out", () => {
    vi.useFakeTimers();
    const onStepDone = vi.fn();
    render(<RecipeAccordion steps={steps} onStepDone={onStepDone} />);
    act(() => screen.getByRole("button", { name: "Start" }).click());
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText("0:02")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2000));
    expect(onStepDone).toHaveBeenCalledWith("p");
    expect(screen.getByRole("button", { name: /Cook/ })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("SpecSheetAccordion", () => {
  it("renders a definition list and expands detail", async () => {
    const { container } = render(<SpecSheetAccordion rows={[{ value: "f", label: "Format", summary: "TSX", detail: "One file each." }]} />);
    expect(container.querySelector("dl")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Format/ }));
    expect(screen.getByText("One file each.")).toBeInTheDocument();
  });
});

describe("MasterDetailAccordion", () => {
  it("shows the category and swaps detail between rows", async () => {
    render(<MasterDetailAccordion defaultValue="a" items={[{ value: "a", title: "Auth", category: "Core", detail: "Login flow." }, { value: "b", title: "Billing", detail: "Invoices." }]} />);
    expect(screen.getByText("Login flow.")).toBeInTheDocument();
    expect(screen.getByText("Core")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Billing/ }));
    expect(screen.getByText("Invoices.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Auth/ })).toHaveAttribute("aria-expanded", "false");
  });
});
