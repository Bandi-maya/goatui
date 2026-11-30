import * as React from "react";
import { describe, expect, it, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import {
  UsagePriceSlider,
  PlanToggle,
  RoiCalculatorCard,
  FeatureMatrix,
  CurrencySelector,
  SeatStepper,
  AddonPicker,
  CouponInput,
  EnterpriseContactCard,
  BillingCycleSwitch,
  PriceAnchor,
  PlanQuizStep,
} from "../src";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO;
});
afterEach(cleanup);

describe("pricing calculators", () => {
  it("UsagePriceSlider computes tiered price and steps with keys", () => {
    render(
      <UsagePriceSlider
        aria-label="UPS"
        title="Usage"
        unitLabel="events"
        min={0}
        max={1000}
        step={100}
        defaultValue={500}
        tiers={[{ upTo: 200, perUnit: 0.1 }, { upTo: 1000, perUnit: 0.05 }]}
      />
    );
    const priceText = () => screen.getByRole("region", { name: "UPS" }).querySelector('[aria-live="polite"]')!.textContent;
    // 200*0.1 + 300*0.05 = 35
    expect(priceText()).toContain("$35");
    const slider = screen.getByRole("slider", { name: "UPS" });
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    // 200*0.1 + 400*0.05 = 40
    expect(priceText()).toContain("$40");
    expect(slider.getAttribute("aria-valuenow")).toBe("600");
  });

  it("PlanToggle selects via radio semantics and arrows", () => {
    let picked = -1;
    render(
      <PlanToggle
        aria-label="PT"
        options={[
          { name: "Solo", price: "$12", period: "/ mo" },
          { name: "Team", price: "$49", period: "/ mo", badge: "Save 30%" },
        ]}
        onSelectedChange={(i) => { picked = i; }}
      />
    );
    const team = screen.getByRole("radio", { name: /Team/ });
    expect(team.getAttribute("aria-checked")).toBe("false");
    fireEvent.keyDown(screen.getByRole("radiogroup", { name: "PT" }), { key: "ArrowRight" });
    expect(team.getAttribute("aria-checked")).toBe("true");
    expect(picked).toBe(1);
    expect(screen.getByText("Save 30%")).toBeTruthy();
  });

  it("RoiCalculatorCard rolls inputs into savings", () => {
    render(<RoiCalculatorCard aria-label="ROI" defaultTeamSize={10} defaultHoursPerWeek={5} defaultHourlyRate={50} />);
    // 10*5*4 = 200 hours; 200*50 = 10000
    expect(screen.getByText("$10,000")).toBeTruthy();
    expect(screen.getByText("200")).toBeTruthy();
    expect(screen.getByText(/Per year: \$120,000/)).toBeTruthy();
  });

  it("FeatureMatrix renders sticky headers, groups and cell semantics", () => {
    const { container } = render(
      <FeatureMatrix
        aria-label="FM"
        plans={[{ id: "a", name: "Basic", price: "$0" }, { id: "b", name: "Pro", price: "$18" }]}
        groups={[{ title: "Core", rows: [{ label: "Projects", values: ["3", "Unlimited"] }, { label: "SSO", values: [false, true] }] }]}
        highlightPlan={1}
      />
    );
    expect(screen.getByRole("columnheader", { name: /Pro/ })).toBeTruthy();
    expect(screen.getByRole("rowheader", { name: "SSO" })).toBeTruthy();
    expect(screen.getByText("Included")).toBeTruthy();
    expect(screen.getByText("Not included")).toBeTruthy();
    expect(container.querySelector("th.sticky")).toBeTruthy();
  });

  it("CurrencySelector opens the listbox and picks a currency", () => {
    let code = "";
    render(
      <CurrencySelector
        aria-label="CUR"
        currencies={[{ code: "USD", symbol: "$" }, { code: "EUR", symbol: "€" }, { code: "INR", symbol: "₹" }]}
        defaultValue="USD"
        onValueChange={(c) => { code = c; }}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "CUR" }));
    const option = screen.getByRole("option", { name: /INR/ });
    fireEvent.click(option);
    expect(code).toBe("INR");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(screen.getByRole("button", { name: "CUR" }).textContent).toContain("₹");
  });

  it("SeatStepper applies the matching tier and totals", () => {
    render(
      <SeatStepper
        aria-label="SEAT"
        tiers={[{ minSeats: 1, perSeat: 10 }, { minSeats: 5, perSeat: 8 }]}
        defaultValue={4}
      />
    );
    expect(screen.getByText("$40")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add a seat" }));
    // 5 seats at 8 = 40, tier note appears
    expect(screen.getByText(/5\+ tier/)).toBeTruthy();
    expect(screen.getByText("$40")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add a seat" }));
    expect(screen.getByText("$48")).toBeTruthy();
  });

  it("AddonPicker sums selected add-ons", () => {
    let sel: string[] = [];
    const { container } = render(
      <AddonPicker
        aria-label="AO"
        items={[{ id: "sso", name: "SSO", price: 20 }, { id: "audit", name: "Audit log", price: 15 }]}
        onSelectionChange={(ids) => { sel = ids; }}
      />
    );
    const total = () => container.querySelector('[aria-live="polite"]')!.textContent;
    expect(total()).toContain("+$0/ mo");
    fireEvent.click(screen.getByRole("checkbox", { name: /SSO/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Audit log/ }));
    expect(total()).toContain("+$35/ mo");
    expect(sel).toEqual(["sso", "audit"]);
    fireEvent.click(screen.getByRole("checkbox", { name: /SSO/ }));
    expect(total()).toContain("+$15/ mo");
  });

  it("CouponInput applies and removes codes, flags bad ones", async () => {
    render(<CouponInput aria-label="CPN" onApply={(c) => c === "SAVE10"} />);
    const input = screen.getByLabelText("Coupon code");
    fireEvent.change(input, { target: { value: "BAD" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    await screen.findByRole("alert");
    fireEvent.change(input, { target: { value: "SAVE10" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    await screen.findByText("SAVE10");
    expect(screen.queryByLabelText("Coupon code")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Remove code" }));
    expect(screen.getByLabelText("Coupon code")).toBeTruthy();
  });

  it("EnterpriseContactCard links the contact and fires the CTA", () => {
    let cta = 0;
    render(
      <EnterpriseContactCard
        aria-label="ECC"
        bullets={["SSO and SCIM", "99.9% SLA"]}
        contactName="Pri"
        contactEmail="sales@example.com"
        onCtaClick={() => { cta += 1; }}
      />
    );
    expect(screen.getByRole("link", { name: "sales@example.com" }).getAttribute("href")).toBe("mailto:sales@example.com");
    fireEvent.click(screen.getByRole("link", { name: "Talk to us" }));
    expect(cta).toBe(1);
    expect(screen.getByText("SSO and SCIM")).toBeTruthy();
  });

  it("BillingCycleSwitch moves with arrows and shows badges", () => {
    let id = "";
    render(
      <BillingCycleSwitch
        aria-label="BCS"
        cycles={[
          { id: "mo", label: "Monthly", note: "$10 / mo" },
          { id: "yr", label: "Yearly", badge: "Save 20%", note: "$96 / yr" },
        ]}
        onValueChange={(v) => { id = v; }}
      />
    );
    const yr = screen.getByRole("radio", { name: /Yearly/ });
    fireEvent.keyDown(screen.getByRole("radiogroup", { name: "BCS" }), { key: "ArrowDown" });
    expect(yr.getAttribute("aria-checked")).toBe("true");
    expect(id).toBe("yr");
    expect(screen.getByText("Save 20%")).toBeTruthy();
  });

  it("PriceAnchor shows anchor, current and save pill with sr text", () => {
    render(<PriceAnchor aria-label="PA" anchor="$40" current="$28" period="/ mo" saveLabel="Save 30%" align="center" />);
    expect(screen.getByText("Was $40")).toBeTruthy();
    expect(screen.getByText("$28")).toBeTruthy();
    expect(screen.getByText("Save 30%")).toBeTruthy();
  });

  it("PlanQuizStep gates continue on a selection", () => {
    let done = "";
    render(
      <PlanQuizStep
        aria-label="PQS"
        step={2}
        totalSteps={4}
        question="How big is your team?"
        options={[{ id: "small", label: "1-10" }, { id: "big", label: "50+", description: "Multiple squads" }]}
        onContinue={(v) => { done = v; }}
      />
    );
    const cont = screen.getByRole("button", { name: "Continue" });
    expect((cont as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: /50\+/ }));
    expect((cont as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(cont);
    expect(done).toBe("big");
    expect(screen.getByText("Question 2 of 4")).toBeTruthy();
  });
});
