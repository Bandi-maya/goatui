import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FaqSearchAccordion } from "../src/components/faq-search-accordion";
import { ChipCloudAccordion } from "../src/components/chip-cloud-accordion";
import { MediaRowsAccordion } from "../src/components/media-rows-accordion";
import { ProgressAccordion } from "../src/components/progress-accordion";
import { CommandListAccordion } from "../src/components/command-list-accordion";

describe("FaqSearchAccordion", () => {
  const items = [
    { value: "a", question: "How do I install it?", answer: "Copy and paste." },
    { value: "b", question: "Is it themeable?", answer: "Yes, via tokens." },
  ];
  it("filters, highlights the match and shows an empty state", async () => {
    render(<FaqSearchAccordion items={items} />);
    const box = screen.getByRole("searchbox", { name: "Filter questions" });
    await userEvent.type(box, "theme");
    expect(screen.queryByText(/install/)).not.toBeInTheDocument();
    expect(screen.getByText("theme", { selector: "mark" })).toBeInTheDocument();
    await userEvent.clear(box);
    await userEvent.type(box, "zzz");
    expect(screen.getByText(/No answers match/)).toBeInTheDocument();
  });
  it("opens an answer", async () => {
    render(<FaqSearchAccordion items={items} />);
    await userEvent.click(screen.getByRole("button", { name: /install/ }));
    expect(screen.getByText("Copy and paste.")).toBeInTheDocument();
  });
});

describe("ChipCloudAccordion", () => {
  it("shows the count and the chips when open", async () => {
    render(<ChipCloudAccordion groups={[{ value: "g", title: "Languages", chips: ["TS", "Go", "Rust"] }]} />);
    expect(screen.getByText("3")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Languages/ }));
    expect(screen.getByText("Rust")).toBeInTheDocument();
  });
});

describe("MediaRowsAccordion", () => {
  it("opens a row and shows its description", async () => {
    const onValueChange = vi.fn();
    render(<MediaRowsAccordion onValueChange={onValueChange} items={[{ value: "m", title: "Launch crew", people: ["PM", "JB"], description: "Four people on it." }]} />);
    await userEvent.click(screen.getByRole("button", { name: /Launch crew/ }));
    expect(screen.getByText("Four people on it.")).toBeInTheDocument();
    expect(onValueChange).toHaveBeenCalledWith("m");
  });
});

describe("ProgressAccordion", () => {
  it("exposes progress and lists the breakdown", async () => {
    render(<ProgressAccordion items={[{ value: "p", title: "Storage", percent: 72, breakdown: [["Photos", "40 GB"], ["Docs", "12 GB"]] }]} />);
    expect(screen.getByRole("progressbar", { name: "Storage progress" })).toHaveAttribute("aria-valuenow", "72");
    await userEvent.click(screen.getByRole("button", { name: /Storage/ }));
    expect(screen.getByText("40 GB")).toBeInTheDocument();
  });
  it("clamps out-of-range values", () => {
    render(<ProgressAccordion items={[{ value: "p", title: "Over", percent: 180, breakdown: [] }]} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("CommandListAccordion", () => {
  const items = [
    { value: "a", title: "Open palette", content: "Opens it.", shortcut: "Cmd K" },
    { value: "b", title: "Go home", content: "Goes home." },
    { value: "c", title: "Help", content: "Shows help." },
  ];
  it("moves focus with arrows and j/k and wraps", async () => {
    render(<CommandListAccordion items={items} />);
    const [a, b, c] = screen.getAllByRole("button");
    a.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(b).toHaveFocus();
    await userEvent.keyboard("j");
    expect(c).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(a).toHaveFocus();
    await userEvent.keyboard("k");
    expect(c).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(a).toHaveFocus();
  });
  it("toggles with Enter and keeps a single tab stop", async () => {
    render(<CommandListAccordion items={items} />);
    const [a, b] = screen.getAllByRole("button");
    expect(a).toHaveAttribute("tabindex", "0");
    expect(b).toHaveAttribute("tabindex", "-1");
    a.focus();
    await userEvent.keyboard("{Enter}");
    expect(a).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Cmd K")).toBeInTheDocument();
  });
});
