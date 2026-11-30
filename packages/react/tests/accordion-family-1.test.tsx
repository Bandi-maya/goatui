import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LedgerAccordion } from "../src/components/ledger-accordion";
import { DossierAccordion } from "../src/components/dossier-accordion";
import { CardStackAccordion } from "../src/components/card-stack-accordion";
import { RuleLinesAccordion } from "../src/components/rule-lines-accordion";
import { StepperAccordion } from "../src/components/stepper-accordion";
import { SignalAccordion } from "../src/components/signal-accordion";
import { TimelineAccordion } from "../src/components/timeline-accordion";

const items = [
  { value: "a", title: "Alpha", content: "Alpha body" },
  { value: "b", title: "Beta", content: "Beta body" },
];

describe("LedgerAccordion", () => {
  it("opens one item at a time and reports changes", async () => {
    const onValueChange = vi.fn();
    render(<LedgerAccordion items={items} onValueChange={onValueChange} />);
    const a = screen.getByRole("button", { name: "Alpha" });
    const b = screen.getByRole("button", { name: "Beta" });
    expect(a).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(a);
    expect(a).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: "Alpha" })).toHaveTextContent("Alpha body");
    await userEvent.click(b);
    expect(a).toHaveAttribute("aria-expanded", "false");
    expect(onValueChange).toHaveBeenLastCalledWith("b");
    await userEvent.click(b);
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });
  it("honours defaultValue, controlled value and forwards ref and className", () => {
    const ref = React.createRef<HTMLDivElement>();
    const { rerender } = render(<LedgerAccordion ref={ref} className="extra" items={items} defaultValue="b" />);
    expect(ref.current).toHaveClass("extra");
    expect(screen.getByRole("button", { name: "Beta" })).toHaveAttribute("aria-expanded", "true");
    rerender(<LedgerAccordion ref={ref} className="extra" items={items} value="a" />);
    expect(screen.getByRole("button", { name: "Alpha" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("DossierAccordion", () => {
  const files = [{ value: "f", title: "Brand", children: [{ value: "x", title: "Logo", content: "Logo copy" }] }];
  it("opens a file then a nested item", async () => {
    render(<DossierAccordion files={files} />);
    await userEvent.click(screen.getByRole("button", { name: /Brand/ }));
    expect(screen.getByText("1 file")).toBeInTheDocument();
    const logo = screen.getByRole("button", { name: "Logo" });
    await userEvent.click(logo);
    expect(logo).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Logo copy")).toBeInTheDocument();
  });
});

describe("CardStackAccordion", () => {
  it("allows several cards open at once", async () => {
    const cards = [
      { value: "1", title: "One", tag: "Guide", lines: ["l1", "l2"] },
      { value: "2", title: "Two", lines: ["l3"] },
    ];
    const onValueChange = vi.fn();
    render(<CardStackAccordion items={cards} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: /One/ }));
    await userEvent.click(screen.getByRole("button", { name: /Two/ }));
    expect(screen.getByText("l1")).toBeInTheDocument();
    expect(screen.getByText("l3")).toBeInTheDocument();
    expect(onValueChange).toHaveBeenLastCalledWith(["1", "2"]);
  });
});

describe("RuleLinesAccordion", () => {
  it("numbers rows and toggles", async () => {
    render(<RuleLinesAccordion items={items} />);
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("02")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Alpha/ }));
    expect(screen.getByText("Alpha body")).toBeInTheDocument();
  });
});

describe("StepperAccordion", () => {
  it("marks earlier steps done and the active step current", async () => {
    const onValueChange = vi.fn();
    render(<StepperAccordion steps={items} onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: /Alpha/ })).toHaveAttribute("aria-current", "step");
    await userEvent.click(screen.getByRole("button", { name: /Beta/ }));
    expect(onValueChange).toHaveBeenCalledWith(1);
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("button", { name: /Alpha/ })).not.toHaveAttribute("aria-current");
  });
});

describe("SignalAccordion", () => {
  it("shows badges and toggles panels", async () => {
    render(<SignalAccordion items={[{ ...items[0], badge: 4 }, { ...items[1], badge: 9 }]} />);
    expect(screen.getByText("4")).toBeInTheDocument();
    const a = screen.getByRole("button", { name: /Alpha/ });
    await userEvent.click(a);
    expect(a).toHaveAttribute("aria-expanded", "true");
  });
});

describe("TimelineAccordion", () => {
  it("shows dates and opens entries", async () => {
    render(<TimelineAccordion items={[{ ...items[0], date: "Mar 04" }, { ...items[1], date: "Mar 19" }]} />);
    expect(screen.getByText("Mar 19")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Beta/ }));
    expect(screen.getByText("Beta body")).toBeInTheDocument();
  });
});
