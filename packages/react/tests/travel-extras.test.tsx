import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TripCountdownTile } from "../src/components/trip-countdown-tile";
import { FareRulesAccordionRow } from "../src/components/fare-rules-accordion-row";
import { TravellerCountStepper } from "../src/components/traveller-count-stepper";
import { CheckInReminderBanner } from "../src/components/check-in-reminder-banner";

describe("TripCountdownTile", () => {
  it("shows days left and trip info", () => {
    render(<TripCountdownTile title="Goa with the team" destination="Goa" daysLeft={12} departureLine="Fri 12 Dec" />);
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("days")).toBeInTheDocument();
    expect(screen.getByText(/Fri 12 Dec/)).toBeInTheDocument();
  });
  it("uses singular for one day", () => {
    render(<TripCountdownTile title="Home" daysLeft={1} />);
    expect(screen.getByText("day")).toBeInTheDocument();
  });
});

describe("FareRulesAccordionRow", () => {
  it("expands to show rules", () => {
    const onOpenChange = vi.fn();
    render(
      <FareRulesAccordionRow
        title="Economy Flexi"
        rules={[{ label: "Changes", value: "Free up to 24 h" }, { label: "Refunds", value: "Credit only" }]}
        onOpenChange={onOpenChange}
      />
    );
    const btn = screen.getByRole("button", { name: "Economy Flexi" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Credit only")).not.toBeInTheDocument();
    fireEvent.click(btn);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Credit only")).toBeInTheDocument();
    expect(screen.getByText("Free up to 24 h")).toBeInTheDocument();
  });
});

describe("TravellerCountStepper", () => {
  it("steps counts within min and max", () => {
    const onChange = vi.fn();
    render(
      <TravellerCountStepper
        travellers={[
          { id: "adults", label: "Adults", hint: "12+ years", count: 1, min: 1 },
          { id: "infants", label: "Infants", hint: "Under 2", count: 0, max: 2 },
        ]}
        onChange={onChange}
      />
    );
    expect(screen.getByRole("button", { name: "Decrease Adults" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Increase Adults" }));
    expect(onChange).toHaveBeenCalledWith("adults", 2);
    expect(screen.getByRole("button", { name: "Decrease Infants" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Increase Infants" }));
    expect(onChange).toHaveBeenCalledWith("infants", 1);
  });
});

describe("CheckInReminderBanner", () => {
  it("acts and dismisses", () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();
    render(<CheckInReminderBanner flightNumber="6E-123" message="Check-in closes in 4 h" onAction={onAction} onDismiss={onDismiss} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Check in" }));
    expect(onAction).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss reminder" }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});
