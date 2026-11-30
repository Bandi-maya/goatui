import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CheckInKeySafeRow, WifiAppliancesRow, BinDayRowHx as BinDayRow, LocalWalksRow, NearestShopPharmacyRow, HeatingHotWaterNoteRow, GuestbookEntryRow, CottageParkingNoteRow, CottageBedroomLayoutRow, ArrivalWindowRow, WelcomeBasketNoteRow, LateCheckoutRequestRow } from "../src";

describe("CheckInKeySafeRow", () => {
  it("says Code sent or Code pending", () => {
    const { rerender } = render(<CheckInKeySafeRow checkIn="Sat 3 pm" keySafe="sent" />);
    expect(screen.getByText("Code sent")).toBeInTheDocument();
    rerender(<CheckInKeySafeRow checkIn="Sat 3 pm" keySafe="pending" />);
    expect(screen.getByText("Code pending")).toBeInTheDocument();
  });
});
describe("WifiAppliancesRow", () => {
  it("shows network and appliances", () => {
    render(<WifiAppliancesRow network="Cottage_Guest" appliances={["Oven", "Washer"]} />);
    expect(screen.getByText("Cottage_Guest")).toBeInTheDocument();
    expect(screen.getByText("Oven, Washer")).toBeInTheDocument();
  });
});
describe("BinDayRow", () => {
  it("shows day and bins", () => {
    render(<BinDayRow day="Thursday" bins={["Green bin", "Recycling"]} />);
    expect(screen.getByText("Thursday")).toBeInTheDocument();
    expect(screen.getByText("Green bin, Recycling")).toBeInTheDocument();
  });
});
describe("LocalWalksRow", () => {
  it("lists walks", () => {
    render(<LocalWalksRow walks={[{ name: "Harbour loop", distance: "3 km", time: "1 hour" }, { name: "Chapel hill", distance: "5 km" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("3 km, 1 hour")).toBeInTheDocument();
    expect(screen.getByText("5 km")).toBeInTheDocument();
  });
});
describe("NearestShopPharmacyRow", () => {
  it("shows both with distances", () => {
    render(<NearestShopPharmacyRow shop={{ name: "Corner Store", distance: "0.4 km" }} pharmacy={{ name: "High St", distance: "1.2 km" }} />);
    expect(screen.getByText("Corner Store")).toBeInTheDocument();
    expect(screen.getByText("1.2 km")).toBeInTheDocument();
  });
});
describe("HeatingHotWaterNoteRow", () => {
  it("shows both notes as given", () => {
    render(<HeatingHotWaterNoteRow heating="Thermostat in the hall." hotWater="Ready in 30 minutes." />);
    expect(screen.getByText(/Thermostat in the hall\./)).toBeInTheDocument();
    expect(screen.getByText(/Ready in 30 minutes\./)).toBeInTheDocument();
  });
});
describe("GuestbookEntryRow", () => {
  it("shows guest, date and entry", () => {
    render(<GuestbookEntryRow guest="Okafor family" date="Aug 2026" entry="A lovely week." />);
    expect(screen.getByText(/Okafor family · Aug 2026/)).toBeInTheDocument();
    expect(screen.getByText("A lovely week.")).toBeInTheDocument();
  });
});
describe("CottageParkingNoteRow", () => {
  it("counts spaces", () => {
    const { rerender } = render(<CottageParkingNoteRow spaces={2} />);
    expect(screen.getByText("2 spaces")).toBeInTheDocument();
    rerender(<CottageParkingNoteRow spaces={1} />);
    expect(screen.getByText("1 space")).toBeInTheDocument();
  });
});
describe("CottageBedroomLayoutRow", () => {
  it("lists bedrooms", () => {
    render(<CottageBedroomLayoutRow rooms={[{ name: "Bedroom 1", beds: "Double" }, { name: "Loft", beds: "Sofa bed" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Sofa bed")).toBeInTheDocument();
  });
});
describe("ArrivalWindowRow", () => {
  it("says Flexible or Fixed window", () => {
    const { rerender } = render(<ArrivalWindowRow from="3 pm" to="6 pm" flexible />);
    expect(screen.getByText("Flexible")).toBeInTheDocument();
    rerender(<ArrivalWindowRow from="3 pm" to="6 pm" />);
    expect(screen.getByText("Fixed window")).toBeInTheDocument();
  });
});
describe("WelcomeBasketNoteRow", () => {
  it("says Included or Not included", () => {
    const { rerender } = render(<WelcomeBasketNoteRow items={["Milk", "Tea"]} included />);
    expect(screen.getByText("Included")).toBeInTheDocument();
    expect(screen.getByText("Milk, Tea")).toBeInTheDocument();
    rerender(<WelcomeBasketNoteRow items={["Milk"]} included={false} />);
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
});
describe("LateCheckoutRequestRow", () => {
  it("requests with a button, then names each state", () => {
    const f = vi.fn();
    const { rerender } = render(<LateCheckoutRequestRow time="12 pm" state="none" onRequest={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Request" }));
    expect(f).toHaveBeenCalled();
    rerender(<LateCheckoutRequestRow time="12 pm" state="requested" />);
    expect(screen.getByText("Requested")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<LateCheckoutRequestRow time="12 pm" state="approved" />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
    rerender(<LateCheckoutRequestRow time="12 pm" state="declined" />);
    expect(screen.getByText("Declined")).toBeInTheDocument();
  });
});
