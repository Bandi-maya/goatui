import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { SeatPricing } from "../src/components/seat-pricing";
import { ExpandPricing } from "../src/components/expand-pricing";
import { DeckPricing } from "../src/components/deck-pricing";
import { UsagePricing } from "../src/components/usage-pricing";
import { LitPricing } from "../src/components/lit-pricing";
import { MorphPricing } from "../src/components/morph-pricing";
import { FlipPricing } from "../src/components/flip-pricing";
import { ReceiptPricing } from "../src/components/receipt-pricing";
import { CompareTable } from "../src/components/compare-table";
import { WordmarkFooter } from "../src/components/wordmark-footer";
import { DisclosureFooter } from "../src/components/disclosure-footer";
import { LaunchFooter } from "../src/components/launch-footer";
import { RibbonFooter } from "../src/components/ribbon-footer";
import { PrefsFooter } from "../src/components/prefs-footer";
import { FocusFooter } from "../src/components/focus-footer";
import { ClockFooter } from "../src/components/clock-footer";
import { SlideFooter } from "../src/components/slide-footer";
import { StatusFooter } from "../src/components/status-footer";

const plans = [
  { id: "free", name: "Free", monthly: 0, features: ["1 project"] },
  { id: "pro", name: "Pro", monthly: 19, yearly: 15, features: ["Unlimited projects"] },
  { id: "team", name: "Team", monthly: 49, yearly: 39, features: ["SSO"] },
];
const columns = [{ heading: "Product", links: [{ label: "Docs", href: "/docs" }, { label: "Pricing", href: "/p" }] }, { heading: "Company", links: [{ label: "About", href: "/a" }] }];
const links = [{ label: "Docs", href: "/docs" }, { label: "About", href: "/a" }];

describe("SeatPricing", () => {
  const bands = [{ from: 1, to: 10, rate: 12 }, { from: 11, to: 50, rate: 9 }, { from: 51, to: 100, rate: 7 }];
  it("picks the band and total from the slider", () => {
    const onSeatsChange = vi.fn();
    const { container } = render(<SeatPricing bands={bands} defaultSeats={5} onSeatsChange={onSeatsChange} className="x" />);
    expect(container.firstElementChild).toHaveClass("x");
    expect(container.querySelector("[data-total]")).toHaveTextContent("$60");
    fireEvent.change(screen.getByRole("slider"), { target: { value: "20" } });
    expect(onSeatsChange).toHaveBeenCalledWith(20);
    expect(container.querySelector("[data-total]")).toHaveTextContent("$180");
    expect(container.querySelector("[data-active=true]")).toHaveTextContent("11 to 50");
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuetext", "20 seats");
  });
});

describe("ExpandPricing", () => {
  it("opens a plan on click and reports it", () => {
    const onValueChange = vi.fn();
    const onChoose = vi.fn();
    render(<ExpandPricing plans={plans} defaultValue="pro" onValueChange={onValueChange} onChoose={onChoose} openOnHover={false} />);
    const pro = screen.getByRole("button", { name: "Pro" });
    const team = screen.getByRole("button", { name: "Team" });
    expect(pro).toHaveAttribute("aria-expanded", "true");
    expect(team).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(team);
    expect(onValueChange).toHaveBeenCalledWith("team");
    expect(team).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Choose Team" }));
    expect(onChoose).toHaveBeenCalledWith(plans[2]);
  });
});

describe("DeckPricing", () => {
  it("is a tablist that moves with arrow keys and puts the active card on top", () => {
    const { container } = render(<DeckPricing plans={plans} defaultValue="free" />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
    expect(screen.getAllByRole("tab")[1]).toHaveAttribute("aria-selected", "true");
    expect(container.querySelector('[data-depth="0"]')).toHaveAttribute("id", expect.stringContaining("pro"));
    fireEvent.keyDown(screen.getAllByRole("tab")[1], { key: "ArrowLeft" });
    expect(screen.getAllByRole("tab")[0]).toHaveAttribute("aria-selected", "true");
  });
});

describe("UsagePricing", () => {
  it("adds base and overage costs", () => {
    const onChange = vi.fn();
    const { container } = render(<UsagePricing base={9} meters={[{ id: "req", label: "Requests", unit: "M", max: 50, included: 5, rate: 2, defaultValue: 5 }]} onChange={onChange} />);
    expect(container.querySelector("[data-total]")).toHaveTextContent("$9.00");
    fireEvent.change(screen.getByLabelText(/Requests/), { target: { value: "12" } });
    expect(container.querySelector("[data-total]")).toHaveTextContent("$23.00");
    expect(onChange).toHaveBeenCalledWith({ values: { req: 12 }, total: 23 });
  });
});

describe("LitPricing", () => {
  it("renders the card and lights the border while the pointer is over it", () => {
    const { container } = render(<LitPricing name="Pro" price="$19" features={["A"]} />);
    expect(screen.getByText("Pro")).toBeInTheDocument();
    const wrap = container.firstElementChild as HTMLElement;
    expect(wrap).toHaveAttribute("data-lit", "off");
    const ev = new Event("pointermove", { bubbles: true });
    Object.assign(ev, { clientX: 10, clientY: 10 });
    fireEvent(wrap, ev);
    expect(wrap).toHaveAttribute("data-lit", "on");
    fireEvent.pointerLeave(wrap);
    expect(wrap).toHaveAttribute("data-lit", "off");
  });
});


describe("FlipPricing", () => {
  it("toggles faces and hides the inactive one", () => {
    const onYearlyChange = vi.fn();
    const { container } = render(<FlipPricing plans={plans} onYearlyChange={onYearlyChange} />);
    expect(container.querySelector('[data-face="back"]')).toHaveAttribute("aria-hidden", "true");
    fireEvent.click(screen.getByRole("button", { name: "Show yearly" }));
    expect(onYearlyChange).toHaveBeenCalledWith(true);
    expect(container.querySelector('[data-face="front"]')).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByText("Save $48").length).toBe(1);
  });
});

describe("ReceiptPricing", () => {
  it("builds the receipt from ticked add-ons", () => {
    const onCheckout = vi.fn();
    const { container } = render(<ReceiptPricing planName="Pro" planPrice={19} addons={[{ id: "s", label: "Support", price: 9 }, { id: "d", label: "Domain", price: 5 }]} onCheckout={onCheckout} />);
    expect(container.querySelector("[data-total]")).toHaveTextContent("$19.00");
    fireEvent.click(screen.getByLabelText(/Support/));
    expect(container.querySelector("[data-total]")).toHaveTextContent("$28.00");
    expect(container.querySelectorAll("[data-lines] li")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Checkout" }));
    expect(onCheckout).toHaveBeenCalledWith({ ids: ["s"], total: 28 });
    fireEvent.click(screen.getByLabelText(/Support/));
    expect(container.querySelectorAll("[data-lines] li")).toHaveLength(1);
  });
});

describe("CompareTable", () => {
  it("renders rows with included marks and highlights a chosen column", () => {
    const onValueChange = vi.fn();
    render(<CompareTable columns={[{ id: "a", name: "Free", price: "$0" }, { id: "b", name: "Pro", price: "$19" }]} rows={[{ feature: "Projects", values: ["3", "Unlimited"] }, { feature: "SSO", values: [false, true] }]} onValueChange={onValueChange} />);
    expect(screen.getByRole("region", { name: "Plan comparison" })).toBeInTheDocument();
    expect(screen.getByText("Unlimited")).toBeInTheDocument();
    expect(screen.getByLabelText("Included")).toBeInTheDocument();
    expect(screen.getByLabelText("Not included")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Free/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /Pro/ }));
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("button", { name: /Pro/ })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("footers", () => {
  it("WordmarkFooter labels the wordmark once and keeps the link columns", () => {
    render(<WordmarkFooter aria-label="Footer" wordmark="GOAT UI" columns={columns} />);
    expect(screen.getByRole("img", { name: "GOAT UI" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
  });
});
