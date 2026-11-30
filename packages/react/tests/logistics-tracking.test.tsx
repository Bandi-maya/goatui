import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  OrderTrackingTimeline, DeliveryEtaCard, CourierCard, PackageStatusChips,
  RouteStopList, ShipmentSummary, AddressPicker, ProofOfDeliveryCard,
  DriverRatingSheet, ListingSummaryCard, ListingFactsGrid, OrderItemsList,
} from "../src";

describe("OrderTrackingTimeline", () => {
  it("renders events and the map slot", () => {
    render(<OrderTrackingTimeline
      mapSlot={<div data-testid="map" />}
      events={[
        { id: "e1", label: "Picked up", time: "29 Nov, 09:10", location: "Hub", state: "done" },
        { id: "e2", label: "Out for delivery", state: "current" },
        { id: "e3", label: "Delivered", state: "pending" },
      ]}
    />);
    expect(screen.getByTestId("map")).toBeInTheDocument();
    expect(screen.getByText("Picked up")).toBeInTheDocument();
    expect(screen.getByText("Out for delivery")).toBeInTheDocument();
  });
});

describe("DeliveryEtaCard", () => {
  it("renders ETA, progress and courier contact", () => {
    const onContact = vi.fn();
    render(<DeliveryEtaCard eta="Arriving by 14:35" status="Out for delivery" distanceNote="3 stops away" progressPercent={70} courierName="Dev" onContactCourier={onContact} />);
    expect(screen.getByText("Arriving by 14:35")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "70");
    fireEvent.click(screen.getByRole("button", { name: /contact courier/i }));
    expect(onContact).toHaveBeenCalled();
  });
});

describe("CourierCard", () => {
  it("renders details with call link and message", () => {
    const onMessage = vi.fn();
    render(<CourierCard name="Dev Rao" vehicle="Bike · KA 05" rating={4.9} deliveries={1240} phone="+919999999999" onMessage={onMessage} />);
    expect(screen.getByRole("link", { name: /call dev rao/i })).toHaveAttribute("href", "tel:+919999999999");
    fireEvent.click(screen.getByRole("button", { name: /message/i }));
    expect(onMessage).toHaveBeenCalled();
  });
});

describe("PackageStatusChips", () => {
  it("selects a status and clears back to all", () => {
    const onChange = vi.fn();
    render(<PackageStatusChips statuses={[
      { id: "transit", label: "In transit", count: 4 },
      { id: "delivered", label: "Delivered", count: 12, tone: "success" },
    ]} onChange={onChange} />);
    expect(screen.getByRole("button", { name: /all 16/i })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /in transit 4/i }));
    expect(onChange).toHaveBeenCalledWith("transit");
    expect(screen.getByRole("button", { name: /in transit 4/i })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("RouteStopList", () => {
  it("renders stops with states and times", () => {
    render(<RouteStopList stops={[
      { id: "s1", name: "Warehouse", time: "09:00", state: "done", kind: "Pickup" },
      { id: "s2", name: "MG Road", address: "12 MG Road", time: "ETA 15:05", state: "current" },
      { id: "s3", name: "Home", state: "upcoming" },
    ]} />);
    expect(screen.getByText("Warehouse")).toBeInTheDocument();
    expect(screen.getByText("ETA 15:05")).toBeInTheDocument();
    expect(screen.getByText("Pickup")).toBeInTheDocument();
  });
});

describe("ShipmentSummary", () => {
  it("renders tracking, route and facts with copy action", () => {
    const onCopy = vi.fn();
    render(<ShipmentSummary trackingNumber="1Z-999" carrier="FastShip" origin="Bengaluru" destination="Mumbai" service="Express" weight="2.4 kg" pieces={2} status="In transit" onCopyTracking={onCopy} />);
    expect(screen.getByText("1Z-999")).toBeInTheDocument();
    expect(screen.getByText("In transit")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /copy/i }));
    expect(onCopy).toHaveBeenCalled();
  });
});

describe("AddressPicker", () => {
  it("selects an address and adds new", () => {
    const onSelect = vi.fn();
    const onAddNew = vi.fn();
    render(<AddressPicker addresses={[
      { id: "a1", label: "Home", line1: "Flat 4B, Palm Court", city: "Bengaluru", postalCode: "560001" },
      { id: "a2", line1: "Office, Tower 2", city: "Bengaluru" },
    ]} onSelect={onSelect} onAddNew={onAddNew} />);
    fireEvent.click(screen.getByRole("radio", { name: /home/i }));
    expect(onSelect).toHaveBeenCalledWith("a1");
    expect(screen.getByRole("radio", { name: /home/i })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("button", { name: /add a new address/i }));
    expect(onAddNew).toHaveBeenCalled();
  });
});

describe("ProofOfDeliveryCard", () => {
  it("renders photo, recipient and time", () => {
    render(<ProofOfDeliveryCard photoUrl="/pod.jpg" receivedBy="Dev Rao" relation="Neighbor" deliveredAt="29 Nov, 14:32" location="Front door" />);
    expect(screen.getByAltText("Delivery photo")).toHaveAttribute("src", "/pod.jpg");
    expect(screen.getByText(/dev rao/i)).toBeInTheDocument();
    expect(screen.getByText("29 Nov, 14:32")).toBeInTheDocument();
  });
  it("shows placeholder without a photo", () => {
    render(<ProofOfDeliveryCard />);
    expect(screen.getByText(/no photo provided/i)).toBeInTheDocument();
  });
});

describe("DriverRatingSheet", () => {
  it("gates submit on a rating and reports rating, tags, comment", () => {
    const onSubmit = vi.fn();
    render(<DriverRatingSheet driverName="Dev Rao" onSubmit={onSubmit} />);
    expect(screen.getByRole("button", { name: /submit rating/i })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    fireEvent.click(screen.getByRole("button", { name: "On time" }));
    fireEvent.change(screen.getByLabelText(/comment/i), { target: { value: "Great" } });
    fireEvent.click(screen.getByRole("button", { name: /submit rating/i }));
    expect(onSubmit).toHaveBeenCalledWith(4, ["On time"], "Great");
  });
});

describe("ListingSummaryCard", () => {
  it("renders price, facts and badge as a link", () => {
    render(<ListingSummaryCard title="Palm Court 4B" address="Indiranagar" price="₹1.2 Cr" beds={3} baths={2} area="1,450 sqft" badge="New" href="/p/4b" />);
    expect(screen.getByText("₹1.2 Cr")).toBeInTheDocument();
    expect(screen.getByText("3 bd · 2 ba · 1,450 sqft")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/p/4b");
  });
});

describe("ListingFactsGrid", () => {
  it("renders fact pairs", () => {
    render(<ListingFactsGrid facts={[{ label: "Type", value: "Apartment" }, { label: "Year built", value: "2019" }]} />);
    expect(screen.getByText("Type")).toBeInTheDocument();
    expect(screen.getByText("2019")).toBeInTheDocument();
  });
});

describe("OrderItemsList", () => {
  it("renders items with customizations, veg marks and total", () => {
    render(<OrderItemsList items={[
      { id: "i1", name: "Paneer tikka", quantity: 2, price: "₹498", customizations: ["Extra spicy"], veg: true },
      { id: "i2", name: "Chicken biryani", quantity: 1, price: "₹349", veg: false },
    ]} total="₹847" />);
    expect(screen.getByText("Paneer tikka")).toBeInTheDocument();
    expect(screen.getByText("Extra spicy")).toBeInTheDocument();
    expect(screen.getByLabelText("Vegetarian")).toBeInTheDocument();
    expect(screen.getByLabelText("Non-vegetarian")).toBeInTheDocument();
    expect(screen.getByText("₹847")).toBeInTheDocument();
  });
});
