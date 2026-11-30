import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HorizontalAccordion } from "../src/components/horizontal-accordion";
import { MosaicAccordion } from "../src/components/mosaic-accordion";
import { TreeAccordion } from "../src/components/tree-accordion";
import { ReorderAccordion } from "../src/components/reorder-accordion";
import { ChecklistAccordion } from "../src/components/checklist-accordion";
import { SwipeActionsAccordion } from "../src/components/swipe-actions-accordion";
import { ReviewsAccordion } from "../src/components/reviews-accordion";

describe("HorizontalAccordion", () => {
  const panels = [
    { value: "s", key: "S", title: "Sketch", description: "Lo-fi frames." },
    { value: "b", key: "B", title: "Build", description: "Real components." },
  ];
  it("shows the copy of the open panel only and switches", async () => {
    const onValueChange = vi.fn();
    render(<HorizontalAccordion panels={panels} onValueChange={onValueChange} />);
    expect(screen.getByText("Lo-fi frames.")).toBeInTheDocument();
    expect(screen.queryByText("Real components.")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Build/ }));
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("button", { name: /Build/ })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("MosaicAccordion", () => {
  it("opens and closes a tile", async () => {
    render(<MosaicAccordion tiles={[{ value: "a", title: "Speed", description: "Fast." }]} />);
    const tile = screen.getByRole("button", { name: /Speed/ });
    await userEvent.click(tile);
    expect(screen.getByText("Fast.")).toBeInTheDocument();
    await userEvent.click(tile);
    expect(tile).toHaveAttribute("aria-expanded", "false");
  });
});

describe("TreeAccordion", () => {
  const nodes = [{ name: "src", children: [{ name: "ui", children: [{ name: "button.tsx" }] }, { name: "index.ts" }] }];
  it("opens nested folders at any depth", async () => {
    render(<TreeAccordion nodes={nodes} />);
    expect(screen.queryByText("index.ts")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "src" }));
    expect(screen.getByText("index.ts")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "ui" }));
    expect(screen.getByText("button.tsx")).toBeInTheDocument();
  });
  it("supports defaultValue paths and reports toggles", async () => {
    const onValueChange = vi.fn();
    render(<TreeAccordion nodes={nodes} defaultValue={["src"]} onValueChange={onValueChange} />);
    expect(screen.getByText("index.ts")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "src" }));
    expect(onValueChange).toHaveBeenCalledWith([]);
  });
});

describe("ReorderAccordion", () => {
  const items = [{ id: "a", title: "Alpha" }, { id: "b", title: "Beta", tag: "P1" }, { id: "c", title: "Gamma" }];
  it("moves a row with Alt+Arrow and reports the new order", async () => {
    const onReorder = vi.fn();
    render(<ReorderAccordion items={items} onReorder={onReorder} />);
    const beta = screen.getByText("Beta").closest("li") as HTMLElement;
    beta.focus();
    await userEvent.keyboard("{Alt>}{ArrowUp}{/Alt}");
    expect(onReorder).toHaveBeenCalledTimes(1);
    expect(onReorder.mock.calls[0][0].map((x: { id: string }) => x.id)).toEqual(["b", "a", "c"]);
    expect(screen.getByText("Beta moved to position 1")).toBeInTheDocument();
    await waitFor(() => expect(beta).toHaveFocus());
  });
  it("ignores moves past the ends", async () => {
    const onReorder = vi.fn();
    render(<ReorderAccordion items={items} onReorder={onReorder} />);
    const user = userEvent.setup();
    (screen.getByText("Alpha").closest("li") as HTMLElement).focus();
    await user.keyboard("{Alt>}{ArrowUp}{/Alt}");
    expect(onReorder).not.toHaveBeenCalled();
  });
});

describe("ChecklistAccordion", () => {
  it("counts done items and sinks them to the bottom", async () => {
    render(<ChecklistAccordion items={[{ id: "1", title: "First" }, { id: "2", title: "Second" }]} />);
    expect(screen.getByText("0")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "First" }));
    expect(screen.getByRole("button", { name: "First" })).toHaveAttribute("aria-pressed", "true");
    const order = screen.getAllByRole("button").map((b) => b.textContent);
    expect(order).toEqual(["Second", "First"]);
  });
});

describe("SwipeActionsAccordion", () => {
  const rows = [{ id: "1", title: "Invoice 104", meta: "$420" }];
  it("opens actions from the button and deletes the row", async () => {
    const onDelete = vi.fn();
    render(<SwipeActionsAccordion rows={rows} onDelete={onDelete} />);
    const more = screen.getByRole("button", { name: "Actions for Invoice 104" });
    expect(more).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(more);
    expect(more).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("button", { name: "Delete Invoice 104" }));
    expect(onDelete).toHaveBeenCalledWith(rows[0]);
  });
  it("calls onArchive", async () => {
    const onArchive = vi.fn();
    render(<SwipeActionsAccordion rows={rows} onArchive={onArchive} />);
    await userEvent.click(screen.getByRole("button", { name: "Actions for Invoice 104" }));
    await userEvent.click(screen.getByRole("button", { name: "Archive Invoice 104" }));
    expect(onArchive).toHaveBeenCalledTimes(1);
  });
});

describe("ReviewsAccordion", () => {
  it("labels the rating and reveals the review", async () => {
    render(<ReviewsAccordion reviews={[{ value: "r", author: "Priya", stars: 4, title: "Great defaults", body: "Easy to skin." }]} />);
    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Great defaults/ }));
    expect(screen.getByText("Easy to skin.")).toBeInTheDocument();
  });
});
