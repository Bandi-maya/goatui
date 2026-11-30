// jsdom lacks IntersectionObserver; framer-motion's in-view animations need it.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
(globalThis as Record<string, unknown>).IntersectionObserver ??= IntersectionObserverStub;

import * as React from "react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PackageTrackerBento } from "../src/components/package-tracker-bento";
import { TransitBoardBento } from "../src/components/transit-board-bento";
import { HydrationBento } from "../src/components/hydration-bento";
import { LibraryLoansBento } from "../src/components/library-loans-bento";
import { EnvelopeBudgetBento } from "../src/components/envelope-budget-bento";
import { PowerUsageBento } from "../src/components/power-usage-bento";
import { StudyPlanBento } from "../src/components/study-plan-bento";
import { GroceryRunBento } from "../src/components/grocery-run-bento";
import { WaterScheduleBento } from "../src/components/water-schedule-bento";
import { GasBookingBento } from "../src/components/gas-booking-bento";
import { MilkDeliveryBento } from "../src/components/milk-delivery-bento";
import { SocietyDuesBento } from "../src/components/society-dues-bento";
import { PrepaidPlanBento } from "../src/components/prepaid-plan-bento";
import { BroadbandBillBento } from "../src/components/broadband-bill-bento";
import { ScooterPapersBento } from "../src/components/scooter-papers-bento";
import { CableTVBento } from "../src/components/cable-tv-bento";
import { PensionCreditBento } from "../src/components/pension-credit-bento";
import { PassportRenewalBento } from "../src/components/passport-renewal-bento";
import { AadhaarUpdateBento } from "../src/components/aadhaar-update-bento";
import { LoanEMIBento } from "../src/components/loan-emi-bento";
import { RationCardBento } from "../src/components/ration-card-bento";
import { LpgBookingBento } from "../src/components/lpg-booking-bento";
import { PropertyTaxBento } from "../src/components/property-tax-bento";
import { FixedDepositBento } from "../src/components/fixed-deposit-bento";
import { ChitFundBento } from "../src/components/chit-fund-bento";
import { GoldSchemeBento } from "../src/components/gold-scheme-bento";

describe("PackageTrackerBento", () => {
  it("renders route stops and marks the current one", () => {
    render(
      <PackageTrackerBento
        route={[
          { label: "Picked up", where: "Hub", time: "09:00", done: true },
          { label: "Out for delivery", where: "Door", time: "Soon", done: false, current: true },
        ]}
      />
    );
    expect(screen.getByRole("region", { name: "Package tracker" })).toBeInTheDocument();
    expect(screen.getByText("Picked up")).toBeInTheDocument();
    expect(screen.getByText("now")).toBeInTheDocument();
    expect(screen.getByText("1 of 2 checkpoints")).toBeInTheDocument();
  });
  it("fires onManage", async () => {
    const user = userEvent.setup();
    const onManage = vi.fn();
    render(<PackageTrackerBento onManage={onManage} />);
    await user.click(screen.getByRole("button", { name: /Manage delivery/ }));
    expect(onManage).toHaveBeenCalled();
  });
});

describe("TransitBoardBento", () => {
  it("renders departures and the soonest badge", () => {
    render(<TransitBoardBento departures={[{ line: "BLUE", dest: "Airport", mins: 7 }]} />);
    expect(screen.getByRole("region", { name: "Transit board" })).toBeInTheDocument();
    expect(screen.getByText("Airport")).toBeInTheDocument();
    expect(screen.getByText("7 min")).toBeInTheDocument();
  });
});

describe("HydrationBento", () => {
  it("logs a glass on tap", async () => {
    const user = userEvent.setup();
    render(<HydrationBento defaultFilled={3} />);
    expect(screen.getByRole("region", { name: "Hydration tracker" })).toBeInTheDocument();
    expect(screen.getByText("750 of 2000 ml")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Glass 4, tap to log" }));
    expect(screen.getByText("1000 of 2000 ml")).toBeInTheDocument();
  });
  it("supports controlled filled state", () => {
    render(<HydrationBento filled={8} />);
    expect(screen.getByText("Goal reached, nicely done")).toBeInTheDocument();
  });
});

describe("LibraryLoansBento", () => {
  it("renews a book, adding days and a renewal mark", async () => {
    const user = userEvent.setup();
    render(<LibraryLoansBento defaultLoans={[{ title: "Book A", author: "Writer", days: 2, renewals: 0 }]} />);
    expect(screen.getByRole("region", { name: "Library loans" })).toBeInTheDocument();
    expect(screen.getByText("2d left")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Renew" }));
    expect(screen.getByText("16d left")).toBeInTheDocument();
    expect(screen.getByText(/renewed 1x/)).toBeInTheDocument();
  });
  it("shows the due-soon badge", () => {
    render(<LibraryLoansBento defaultLoans={[{ title: "B", author: "W", days: 1, renewals: 0 }]} />);
    expect(screen.getByText("1 due soon")).toBeInTheDocument();
  });
});

describe("EnvelopeBudgetBento", () => {
  it("computes totals and marks a full envelope", () => {
    render(<EnvelopeBudgetBento envelopes={[{ name: "Snacks", spent: 100, total: 100 }]} format={(n) => `Rs${n}`} />);
    expect(screen.getByRole("region", { name: "Envelope budget" })).toBeInTheDocument();
    expect(screen.getByText("Rs100 of Rs100")).toBeInTheDocument();
    expect(screen.getAllByText(/full/).length).toBeGreaterThan(0);
  });
});

describe("PowerUsageBento", () => {
  it("renders days chart with the peak highlighted", () => {
    render(<PowerUsageBento days={[10, 20]} />);
    expect(screen.getByRole("region", { name: "Power usage" })).toBeInTheDocument();
    expect(screen.getByText("peak 20")).toBeInTheDocument();
  });
});

describe("StudyPlanBento", () => {
  it("renders subjects and tasks", () => {
    render(<StudyPlanBento subjects={[{ name: "History", pct: 50 }]} tasks={[{ task: "Read chapter 4", done: false }]} />);
    expect(screen.getByRole("region", { name: "Study plan" })).toBeInTheDocument();
    expect(screen.getByText("History")).toBeInTheDocument();
    expect(screen.getByText("Read chapter 4")).toBeInTheDocument();
  });
});

describe("GroceryRunBento", () => {
  it("sums the group prices", () => {
    render(<GroceryRunBento groups={[{ name: "Fruit", items: "Mangoes", price: 300 }]} />);
    expect(screen.getByRole("region", { name: "Grocery run" })).toBeInTheDocument();
    expect(screen.getByText("~₹300")).toBeInTheDocument();
  });
});

describe("WaterScheduleBento", () => {
  it("renders supply days and tank level", () => {
    render(<WaterScheduleBento tankLevel={40} supplyDays={[{ d: "Tue", on: false }]} />);
    expect(screen.getByRole("region", { name: "Water schedule" })).toBeInTheDocument();
    expect(screen.getByText("40%")).toBeInTheDocument();
    expect(screen.getByText("Tue")).toHaveClass("line-through");
  });
});

describe("GasBookingBento", () => {
  it("renders the refill chart and action", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(<GasBookingBento onAction={onAction} refillMonths={[{ m: "Jan", d: 30 }]} />);
    expect(screen.getByRole("region", { name: "Gas booking" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Book refill" }));
    expect(onAction).toHaveBeenCalled();
  });
});

describe("MilkDeliveryBento", () => {
  it("computes the month total from the week", () => {
    render(<MilkDeliveryBento week={[{ d: "Mon", l: 2 }]} monthFactor={10} />);
    expect(screen.getByRole("region", { name: "Milk delivery" })).toBeInTheDocument();
    expect(screen.getByText(/20 L/)).toBeInTheDocument();
  });
});

describe("SocietyDuesBento", () => {
  it("marks unpaid months", () => {
    render(<SocietyDuesBento history={[{ m: "Dec", paid: false }]} />);
    expect(screen.getByRole("region", { name: "Society dues" })).toBeInTheDocument();
    expect(screen.getByText("Dec")).toHaveClass("text-destructive");
  });
});

describe("PrepaidPlanBento", () => {
  it("renders rows and fires the recharge action", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(<PrepaidPlanBento onAction={onAction} rows={[{ label: "Cost", value: "₹10" }]} />);
    expect(screen.getByRole("region", { name: "Prepaid plan" })).toBeInTheDocument();
    expect(screen.getByText("₹10")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Recharge" }));
    expect(onAction).toHaveBeenCalled();
  });
});

describe("BroadbandBillBento", () => {
  it("renders health rows", () => {
    render(<BroadbandBillBento rows={[{ label: "Ping", value: "12 ms" }]} />);
    expect(screen.getByRole("region", { name: "Broadband bill" })).toBeInTheDocument();
    expect(screen.getByText("12 ms")).toBeInTheDocument();
  });
});

describe("errand-pattern bentos", () => {
  const cases = [
    { name: "Scooter papers", C: ScooterPapersBento, props: { title: "PUC expiring" }, text: "PUC expiring" },
    { name: "Cable TV", C: CableTVBento, props: { packsRows: [{ label: "Sports", value: "₹60" }] }, text: "Sports" },
    { name: "Pension", C: PensionCreditBento, props: { creditsRows: [{ label: "Dec 1", value: "₹9,300" }] }, text: "Dec 1" },
    { name: "Passport renewal", C: PassportRenewalBento, props: { title: "PSK visit" }, text: "PSK visit" },
    { name: "Aadhaar update", C: AadhaarUpdateBento, props: { badge: "Booked" }, text: "Booked" },
    { name: "Loan EMI", C: LoanEMIBento, props: { loanRows: [{ label: "Rate", value: "8.5%" }] }, text: "8.5%" },
    { name: "Ration card", C: RationCardBento, props: { monthRows: [{ label: "Rice", value: "10 kg" }] }, text: "10 kg" },
    { name: "LPG booking", C: LpgBookingBento, props: { bookingRows: [{ label: "Amount", value: "₹903" }] }, text: "₹903" },
    { name: "Property tax", C: PropertyTaxBento, props: { yearRows: [{ label: "Paid", value: "April" }] }, text: "April" },
    { name: "Fixed deposit", C: FixedDepositBento, props: { depositRows: [{ label: "Rate", value: "7.1%" }] }, text: "7.1%" },
    { name: "Chit fund", C: ChitFundBento, props: { chitRows: [{ label: "Members", value: "20" }] }, text: "20" },
    { name: "Gold scheme", C: GoldSchemeBento, props: { planRows: [{ label: "Bonus", value: "Free month" }] }, text: "Free month" },
  ];
  for (const { name, C, props, text } of cases as { name: string; C: React.ComponentType<Record<string, unknown> & React.RefAttributes<HTMLElement>>; props: Record<string, unknown>; text: string }[]) {
    it(`${name} renders its region and custom props`, () => {
      render(<C {...props} />);
      expect(screen.getByRole("region", { name })).toBeInTheDocument();
      expect(screen.getAllByText(text).length).toBeGreaterThan(0);
    });
  }
  it("forwards the ref (GoldSchemeBento)", () => {
    const ref = createRef<HTMLElement>();
    render(<GoldSchemeBento ref={ref} />);
    expect(ref.current?.tagName).toBe("SECTION");
  });
});
