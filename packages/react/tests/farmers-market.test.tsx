import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SeasonalProduceAvailabilityRow, VendorPitchNumberRow, MarketDayOpeningHoursRow, TokensCashFloatRow, WeighedPricePerKiloRow, PreOrderPickupRow, OrganicCertificateStatusChip, RecipeSuggestionProduceRow, SoldOutMarkerRow, LoyaltyStampTile, MarketDayWeatherNoteRow, VendorSetupTimeSlotRow } from "../src";

describe("SeasonalProduceAvailabilityRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<SeasonalProduceAvailabilityRow produce="Tomatoes" season="Jun to Sep" status="inSeason" />);
    expect(screen.getByText("In season")).toBeInTheDocument();
    rerender(<SeasonalProduceAvailabilityRow produce="Tomatoes" season="x" status="earlyCrop" />);
    expect(screen.getByText("Early crop")).toBeInTheDocument();
    rerender(<SeasonalProduceAvailabilityRow produce="Tomatoes" season="x" status="ended" />);
    expect(screen.getByText("Season ended")).toBeInTheDocument();
  });
});
describe("VendorPitchNumberRow", () => {
  it("shows the pitch", () => {
    render(<VendorPitchNumberRow vendor="Green Acre" pitch="B14" location="Near the east gate" />);
    expect(screen.getByText("Pitch B14")).toBeInTheDocument();
    expect(screen.getByText("Near the east gate")).toBeInTheDocument();
  });
});
describe("MarketDayOpeningHoursRow", () => {
  it("says Open today", () => {
    const { rerender } = render(<MarketDayOpeningHoursRow day="Saturday" hours="8 am to 1 pm" today />);
    expect(screen.getByText("Open today")).toBeInTheDocument();
    rerender(<MarketDayOpeningHoursRow day="Sunday" hours="9 am to noon" />);
    expect(screen.queryByText("Open today")).toBeNull();
  });
});
describe("TokensCashFloatRow", () => {
  it("says short or ready", () => {
    const { rerender } = render(<TokensCashFloatRow tokens={20} cash={80} target={120} />);
    expect(screen.getByText("$40.00 short")).toBeInTheDocument();
    expect(screen.getByText("20 tokens · $80.00 cash")).toBeInTheDocument();
    rerender(<TokensCashFloatRow tokens={1} cash={120} target={120} currency="£" />);
    expect(screen.getByText("Float ready")).toBeInTheDocument();
    expect(screen.getByText("1 token · £120.00 cash")).toBeInTheDocument();
  });
});
describe("WeighedPricePerKiloRow", () => {
  it("works out the price", () => {
    render(<WeighedPricePerKiloRow produce="Carrots" pricePerKilo={3.5} weightKg={1.2} />);
    expect(screen.getByText("$3.50 per kilo · 1.20 kg")).toBeInTheDocument();
    expect(screen.getByText("$4.20")).toBeInTheDocument();
  });
});
describe("PreOrderPickupRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<PreOrderPickupRow order="2 kg tomatoes" pickupTime="10:30 am" status="ready" />);
    expect(screen.getByText("Ready")).toBeInTheDocument();
    expect(screen.getByText("Pickup 10:30 am")).toBeInTheDocument();
    rerender(<PreOrderPickupRow order="x" pickupTime="y" status="packing" />);
    expect(screen.getByText("Packing")).toBeInTheDocument();
    rerender(<PreOrderPickupRow order="x" pickupTime="y" status="collected" />);
    expect(screen.getByText("Collected")).toBeInTheDocument();
  });
});
describe("OrganicCertificateStatusChip", () => {
  it("writes each status", () => {
    const { rerender } = render(<OrganicCertificateStatusChip status="valid" />);
    expect(screen.getByText("Organic certified")).toBeInTheDocument();
    rerender(<OrganicCertificateStatusChip status="expiring" />);
    expect(screen.getByText("Certificate expiring")).toBeInTheDocument();
    rerender(<OrganicCertificateStatusChip status="expired" />);
    expect(screen.getByText("Certificate expired")).toBeInTheDocument();
  });
});
describe("RecipeSuggestionProduceRow", () => {
  it("lists produce and opens", () => {
    const f = vi.fn();
    render(<RecipeSuggestionProduceRow recipe="Roast veg tray" produce={["carrots", "beets"]} onOpen={f} />);
    expect(screen.getByText("Uses carrots, beets")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "View Roast veg tray" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("SoldOutMarkerRow", () => {
  it("says Sold out with time and restock", () => {
    const { rerender } = render(<SoldOutMarkerRow item="Honey" soldOutAt="10:40 am" restock="More next Saturday" />);
    expect(screen.getByText("Sold out 10:40 am")).toBeInTheDocument();
    expect(screen.getByText("More next Saturday")).toBeInTheDocument();
    rerender(<SoldOutMarkerRow item="Honey" />);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});
describe("LoyaltyStampTile", () => {
  it("counts stamps and says Reward ready", () => {
    const { rerender } = render(<LoyaltyStampTile stamps={4} goal={10} reward="Free jar of honey" />);
    expect(screen.getByText("4 of 10 stamps")).toBeInTheDocument();
    expect(screen.getByText("Free jar of honey")).toBeInTheDocument();
    rerender(<LoyaltyStampTile stamps={10} goal={10} />);
    expect(screen.getByText("Reward ready")).toBeInTheDocument();
  });
});
describe("MarketDayWeatherNoteRow", () => {
  it("shows forecast, temperature and advice", () => {
    render(<MarketDayWeatherNoteRow forecast="Light rain after 11 am" temperature="14 C" advice="Bring covers for the stalls." />);
    expect(screen.getByText("Light rain after 11 am")).toBeInTheDocument();
    expect(screen.getByText("14 C")).toBeInTheDocument();
    expect(screen.getByText("Bring covers for the stalls.")).toBeInTheDocument();
  });
});
describe("VendorSetupTimeSlotRow", () => {
  it("checks in or says Checked in", () => {
    const f = vi.fn();
    const { rerender } = render(<VendorSetupTimeSlotRow vendor="Green Acre" slotTime="6:30 to 7:00 am" checkedIn={false} onCheckIn={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Check in Green Acre" }));
    expect(f).toHaveBeenCalled();
    rerender(<VendorSetupTimeSlotRow vendor="Green Acre" slotTime="x" checkedIn />);
    expect(screen.getByText("Checked in")).toBeInTheDocument();
  });
});
