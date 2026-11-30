import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { DriverArrivalCard } from "../src/components/driver-arrival-card";
import { TripRouteProgress } from "../src/components/trip-route-progress";
import { VehiclePlateRow } from "../src/components/vehicle-plate-row";
import { FareEstimateBreakdown } from "../src/components/fare-estimate-breakdown";
import { TripReceiptLines } from "../src/components/trip-receipt-lines";
import { CourierStatusBanner } from "../src/components/courier-status-banner";

describe("DriverArrivalCard", () => {
  it("words the ETA states", () => {
    const { rerender } = render(<DriverArrivalCard driverName="Ravi" vehicle="White Prius" etaMinutes={4} rating={4.87} />);
    expect(screen.getByRole("status")).toHaveTextContent("Arriving in 4 min");
    expect(screen.getByText("· 4.9 rating")).toBeInTheDocument();
    rerender(<DriverArrivalCard driverName="Ravi" vehicle="White Prius" etaMinutes={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("Arriving now");
    rerender(<DriverArrivalCard driverName="Ravi" vehicle="White Prius" etaMinutes={3} status="arrived" />);
    expect(screen.getByRole("status")).toHaveTextContent("Driver has arrived");
  });
  it("only shows contact buttons that have handlers", () => {
    const onCall = vi.fn();
    render(<DriverArrivalCard driverName="Ravi" vehicle="Car" etaMinutes={2} onCall={onCall} />);
    fireEvent.click(screen.getByRole("button", { name: "Call driver" }));
    expect(onCall).toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Message driver" })).toBeNull();
  });
});

describe("TripRouteProgress", () => {
  it("marks done, next and upcoming stops", () => {
    render(<TripRouteProgress stops={["Home", "Office", "Airport"]} currentIndex={1} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Done");
    expect(items[1]).toHaveTextContent("Next stop");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[2]).toHaveTextContent("Upcoming");
  });
  it("clamps a bad index", () => {
    render(<TripRouteProgress stops={["A", "B"]} currentIndex={9} />);
    expect(screen.getAllByRole("listitem")[1]).toHaveAttribute("aria-current", "step");
  });
});

describe("VehiclePlateRow", () => {
  it("spells the plate", () => {
    render(<VehiclePlateRow model="Toyota Prius" color="White" plate="MH12AB" />);
    expect(screen.getByRole("group", { name: "White Toyota Prius, plate M H 1 2 A B" })).toBeInTheDocument();
  });
});

describe("FareEstimateBreakdown", () => {
  it("totals in cents including a discount", () => {
    render(<FareEstimateBreakdown lines={[{ label: "Base", amount: 12.1 }, { label: "Booking fee", amount: 0.2 }, { label: "Tolls", amount: 3.5 }, { label: "Promo", amount: -2 }]} />);
    expect(screen.getByText("-$2.00")).toBeInTheDocument();
    expect(screen.getByText("Estimated total").nextSibling).toHaveTextContent("$13.80");
    expect(screen.getByText(/final fare may differ/)).toBeInTheDocument();
  });
});

describe("TripReceiptLines", () => {
  it("is a table with a total and payment method", () => {
    render(<TripReceiptLines items={[{ label: "Fare", amount: 8.4, detail: "6.2 km" }, { label: "Fee", amount: 1.25 }, { label: "Tip", amount: 2 }]} paidWith="Visa 4242" />);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Total" }).nextSibling).toHaveTextContent("$11.65");
    expect(screen.getByText("Paid with Visa 4242")).toBeInTheDocument();
    expect(screen.getByText("6.2 km")).toBeInTheDocument();
  });
});

describe("CourierStatusBanner", () => {
  it.each([["preparing", "Preparing your order"], ["picked-up", "Picked up"], ["nearby", "Courier is nearby"], ["delivered", "Delivered"], ["delayed", "Running late"]] as const)("%s", (status, head) => {
    render(<CourierStatusBanner status={status} />);
    expect(screen.getByRole("status")).toHaveTextContent(head);
  });
  it("adds courier and ETA but not an ETA once delivered", () => {
    const { rerender } = render(<CourierStatusBanner status="nearby" courierName="Asha" etaMinutes={3} />);
    expect(screen.getByText("Asha is your courier · Arriving in 3 min")).toBeInTheDocument();
    rerender(<CourierStatusBanner status="delivered" courierName="Asha" etaMinutes={0} />);
    expect(screen.queryByText(/Arriving/)).toBeNull();
  });
});
