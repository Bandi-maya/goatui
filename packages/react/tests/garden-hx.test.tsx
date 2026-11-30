import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WateringScheduleRow, SunlightNeedScale, PlantHealthChipRow, RepotReminderTile, SoilMoistureMeter, GardenBedGridCell, GrowthPhotoTimelineRow, PlantingCalendarStrip, FertilizerLogRow, PestAlertBannerHx as PestAlertBanner, PlantIdResultCardHx as PlantIdResultCard, HarvestReadyTile } from "../src";

describe("WateringScheduleRow", () => {
  it("words the amount and marks watered", () => {
    const f = vi.fn();
    render(<WateringScheduleRow plant="Monstera" amount={2} next="Tomorrow" onWatered={f} />);
    expect(screen.getByRole("img", { name: "Moderate watering, 2 of 3" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark Monstera watered" }));
    expect(f).toHaveBeenCalled();
  });
  it("says overdue in words", () => {
    render(<WateringScheduleRow plant="Fern" amount={1} next="2 days ago" overdue />);
    expect(screen.getByText("Overdue: 2 days ago")).toBeInTheDocument();
  });
});
describe("SunlightNeedScale", () => {
  it("names the level", () => {
    render(<SunlightNeedScale level={3} />);
    expect(screen.getByRole("img", { name: "Sunlight: Partial sun, 3 of 4" })).toBeInTheDocument();
  });
});
describe("PlantHealthChipRow", () => {
  it("shows a word per plant", () => {
    render(<PlantHealthChipRow plants={[{ id: "1", plant: "Basil", health: "thirsty" }, { id: "2", plant: "Aloe", health: "thriving" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Thirsty")).toBeInTheDocument();
    expect(screen.getByText("Thriving")).toBeInTheDocument();
  });
});
describe("RepotReminderTile", () => {
  it("fires done and snooze", () => {
    const d = vi.fn(); const s = vi.fn();
    render(<RepotReminderTile plant="Ficus" due="Due in 2 weeks" pot="20 cm pot" onDone={d} onSnooze={s} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark Ficus repotted" }));
    fireEvent.click(screen.getByRole("button", { name: "Snooze repot for Ficus" }));
    expect(d).toHaveBeenCalled(); expect(s).toHaveBeenCalled();
  });
});
describe("SoilMoistureMeter", () => {
  it("words dry, good and wet", () => {
    const { rerender } = render(<SoilMoistureMeter percent={20} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "20 percent, Dry");
    rerender(<SoilMoistureMeter percent={55} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "55 percent, Good");
    rerender(<SoilMoistureMeter percent={150} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "100 percent, Wet");
  });
});
describe("GardenBedGridCell", () => {
  it("is a toggle with onSelect and names empty cells", () => {
    const f = vi.fn();
    const { rerender } = render(<GardenBedGridCell plant="Tomato" position="Row 1, column 2" selected onSelect={f} />);
    const b = screen.getByRole("button", { name: "Row 1, column 2: Tomato" });
    expect(b).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(b);
    expect(f).toHaveBeenCalled();
    rerender(<GardenBedGridCell position="Row 1, column 3" />);
    expect(screen.getByRole("img", { name: "Row 1, column 3: Empty" })).toBeInTheDocument();
  });
});
describe("GrowthPhotoTimelineRow", () => {
  it("shows date, height and note", () => {
    render(<ul><GrowthPhotoTimelineRow date="Mar 3" height="32 cm" note="First flower" last /></ul>);
    expect(screen.getByText("Mar 3 \u00b7 32 cm")).toBeInTheDocument();
    expect(screen.getByText("First flower")).toBeInTheDocument();
  });
});
describe("PlantingCalendarStrip", () => {
  it("names the action in each month", () => {
    render(<PlantingCalendarStrip crop="Tomato" months={[{ month: "Jan" }, { month: "Feb", action: "sow" }, { month: "Mar", action: "plant" }, { month: "Apr", action: "harvest" }]} />);
    expect(screen.getByLabelText("Feb: Sow")).toBeInTheDocument();
    expect(screen.getByLabelText("Jan: Nothing")).toBeInTheDocument();
    expect(screen.getByLabelText("Apr: Harvest")).toBeInTheDocument();
  });
});
describe("FertilizerLogRow", () => {
  it("shows entry and removes", () => {
    const f = vi.fn();
    render(<FertilizerLogRow product="Seaweed feed" date="Apr 2" amount="5 ml per liter" plant="Basil" onRemove={f} />);
    expect(screen.getByText("Basil \u00b7 5 ml per liter")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove Seaweed feed entry" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("PestAlertBanner", () => {
  it("is an alert with action and dismiss", () => {
    const a = vi.fn(); const d = vi.fn();
    render(<PestAlertBanner pest="Aphids" plant="Roses" advice="Spray with soapy water." onAction={a} onDismiss={d} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Aphids on Roses");
    fireEvent.click(screen.getByRole("button", { name: "Treat" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss alert" }));
    expect(a).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
  });
});
describe("PlantIdResultCard", () => {
  it("clamps confidence and saves", () => {
    const f = vi.fn();
    render(<PlantIdResultCard name="Peace lily" species="Spathiphyllum" confidence={140} onSave={f} />);
    expect(screen.getByText("100% match")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save Peace lily" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("HarvestReadyTile", () => {
  it("harvests", () => {
    const f = vi.fn();
    render(<HarvestReadyTile crop="Tomatoes" amount="About 6" where="Bed 2" onHarvest={f} />);
    expect(screen.getByText("Ready to harvest")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Harvest Tomatoes" }));
    expect(f).toHaveBeenCalled();
  });
});
