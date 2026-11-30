import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ActivitySuitabilityTile,
  RainWindowFinderRow,
  FogVisibilityRow,
  SnowDayChanceTile,
  CommuteRainAlertRow,
  StargazingConditionsRow,
  FishingBiteTimesRow,
  BeachFlagStatusRow,
  LaundryDryingTimeRow,
  CampfireDangerRow,
  MosquitoActivityRow,
  MorningFrostCarRow,
} from "../src";

describe("weather and outdoor activity planner UI", () => {
  it("ActivitySuitabilityTile picks the best score and announces a selection", () => {
    const onSelect = vi.fn();
    render(<ActivitySuitabilityTile onSelect={onSelect} />);
    expect(screen.getByText("Best pick")).toBeInTheDocument();
    expect(screen.getByText(/cycle: 9\/10 - calm and dry until 6 pm/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /hike/i }));
    expect(onSelect).toHaveBeenCalledWith("hike");
    expect(screen.getByText(/hike: 8\/10 - dry trails/i)).toBeInTheDocument();
  });

  it("RainWindowFinderRow arms a notify toggle", () => {
    const onNotify = vi.fn();
    render(<RainWindowFinderRow onNotify={onNotify} />);
    expect(screen.getByText("2:00-5:30 PM")).toBeInTheDocument();
    const btn = screen.getByRole("button", { name: /notify me/i });
    fireEvent.click(btn);
    expect(onNotify).toHaveBeenCalledWith(true);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/ping lands at 2:00/i)).toBeInTheDocument();
  });

  it("FogVisibilityRow derives the drive advice from the distance", () => {
    render(<FogVisibilityRow />);
    expect(screen.getByText("400 m")).toBeInTheDocument();
    expect(screen.getByText("Drive slow")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /fog alert/i }));
    expect(screen.getByText(/clears past 1 km/i)).toBeInTheDocument();
  });

  it("SnowDayChanceTile shows the verdict and arms the 6 AM alert", () => {
    render(<SnowDayChanceTile />);
    expect(screen.getByText("Likely")).toBeInTheDocument();
    expect(screen.getByText(/8 cm expected/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /alert me at 6 am/i }));
    expect(screen.getByText(/before the alarm rings/i)).toBeInTheDocument();
  });

  it("CommuteRainAlertRow picks the umbrella verdict and a leg", () => {
    render(<CommuteRainAlertRow />);
    expect(screen.getByText("Pack the umbrella")).toBeInTheDocument();
    expect(screen.getByText(/8:30 am: 60% rain - take the umbrella/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /6:00 pm/i }));
    expect(screen.getByText(/6:00 pm: 10% rain - a light jacket is enough/i)).toBeInTheDocument();
  });

  it("StargazingConditionsRow rates the night and arms a reminder", () => {
    render(<StargazingConditionsRow />);
    expect(screen.getByText("Great night")).toBeInTheDocument();
    expect(screen.getByText(/thin crescent, sets early/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /remind me at 11 pm/i }));
    expect(screen.getByText(/when the sky is darkest/i)).toBeInTheDocument();
  });

  it("FishingBiteTimesRow plans a window", () => {
    const onPlan = vi.fn();
    render(<FishingBiteTimesRow onPlan={onPlan} />);
    expect(screen.getAllByText("Major").length).toBe(2);
    fireEvent.click(screen.getByRole("button", { name: /6:45-8:15 pm/i }));
    expect(onPlan).toHaveBeenCalledWith("6:45-8:15 PM");
    expect(screen.getByText(/planned: 6:45-8:15 pm/i)).toBeInTheDocument();
  });

  it("BeachFlagStatusRow acknowledges the flag", () => {
    render(<BeachFlagStatusRow />);
    expect(screen.getByText("Yellow flag")).toBeInTheDocument();
    expect(screen.getByText(/watch the current/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /got it/i }));
    expect(screen.getByText(/noted: yellow flag at sample beach/i)).toBeInTheDocument();
  });

  it("LaundryDryingTimeRow shows the factors and arms the ping", () => {
    render(<LaundryDryingTimeRow />);
    expect(screen.getByText(/dry in about 3 h/i)).toBeInTheDocument();
    expect(screen.getByText("Line dry wins today")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /ping when dry/i }));
    expect(screen.getByText(/ping lands in about 3 h/i)).toBeInTheDocument();
  });

  it("CampfireDangerRow fills the scale and acknowledges", () => {
    render(<CampfireDangerRow />);
    expect(screen.getByRole("img", { name: /fire danger high, level 3 of 5/i })).toBeInTheDocument();
    expect(screen.getByText(/gusts to 30 km\/h/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /understood/i }));
    expect(screen.getByText(/noted: high fire danger tonight/i)).toBeInTheDocument();
  });

  it("MosquitoActivityRow explains the level and arms the reminder", () => {
    render(<MosquitoActivityRow />);
    expect(screen.getByText("High")).toBeInTheDocument();
    expect(screen.getByText(/calm air and 27 c at dusk/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /repellent reminder/i }));
    expect(screen.getByText(/before you sit outside/i)).toBeInTheDocument();
  });

  it("MorningFrostCarRow warns and arms the defrost reminder", () => {
    render(<MorningFrostCarRow />);
    expect(screen.getByText("Frost expected")).toBeInTheDocument();
    expect(screen.getByText(/start the car at 7:20 am/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /remind me at 7:15 am/i }));
    expect(screen.getByText(/ten minutes to defrost/i)).toBeInTheDocument();
  });
});
