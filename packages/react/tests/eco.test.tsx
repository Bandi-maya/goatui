import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CarbonFootprintTile } from "../src/components/carbon-footprint-tile";
import { EnergySourceMixBar } from "../src/components/energy-source-mix-bar";
import { OffsetProjectCard } from "../src/components/offset-project-card";
import { EcoActionRow } from "../src/components/eco-action-row";
import { RecyclingScheduleRow } from "../src/components/recycling-schedule-row";
import { WaterUsageGauge } from "../src/components/water-usage-gauge";
import { EmissionsCategoryList } from "../src/components/emissions-category-list";
import { EcoScoreBadge } from "../src/components/eco-score-badge";
import { EcoTipCard } from "../src/components/eco-tip-card";
import { PledgeSliderRow } from "../src/components/pledge-slider-row";
import { EcoHabitStreakStrip } from "../src/components/eco-habit-streak-strip";
import { CommuteModeRow } from "../src/components/commute-mode-row";

describe("CarbonFootprintTile", () => {
  it("words the change", () => {
    const { rerender } = render(<CarbonFootprintTile value={92} history={[80, 100]} />);
    expect(screen.getByText(/Down 8 percent/)).toBeInTheDocument();
    rerender(<CarbonFootprintTile value={120} history={[100]} />);
    expect(screen.getByText(/Up 20 percent/)).toBeInTheDocument();
    expect(screen.getByText(/worse/)).toBeInTheDocument();
  });
});

describe("EnergySourceMixBar", () => {
  it("normalises shares and states renewable percent", () => {
    render(<EnergySourceMixBar sources={[{ id: "s", label: "Solar", value: 30, renewable: true, color: "#d97706" }, { id: "w", label: "Wind", value: 20, renewable: true, color: "#2563eb" }, { id: "g", label: "Gas", value: 50, color: "#6b7280" }]} />);
    expect(screen.getByText("50 percent renewable")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/Solar 30 percent, Wind 20 percent, Gas 50 percent/);
  });
});

describe("OffsetProjectCard", () => {
  it("caps tonnes, shows cost and funds", async () => {
    const onSupport = vi.fn();
    render(<OffsetProjectCard name="Mangroves" funded={98} target={100} pricePerTonne={20} onSupport={onSupport} />);
    await userEvent.click(screen.getByRole("button", { name: "More tonnes" }));
    expect(screen.getByRole("button", { name: "More tonnes" })).toBeDisabled();
    expect(screen.getByText("$40.00")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Support this project" }));
    expect(onSupport).toHaveBeenCalledWith(2, 40);
    expect(screen.getByText(/fully funded/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Support this project" })).toBeNull();
  });
});

describe("EcoActionRow", () => {
  it("shows saving and ticks", async () => {
    const onCheckedChange = vi.fn();
    render(<EcoActionRow title="Cycle to work" savingKg={2.1} onCheckedChange={onCheckedChange} />);
    expect(screen.getByText("Saves 2.1 kg")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Saved 2.1 kg")).toBeInTheDocument();
  });
});

describe("RecyclingScheduleRow", () => {
  it("words timing and toggles reminder", async () => {
    const onReminderChange = vi.fn();
    render(<RecyclingScheduleRow stream="Glass" daysUntil={1} date="Thu 4 Dec" onReminderChange={onReminderChange} />);
    expect(screen.getByText("Tomorrow")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("switch", { name: "Remind me about Glass" }));
    expect(onReminderChange).toHaveBeenCalledWith(true);
  });
});

describe("WaterUsageGauge", () => {
  it("is a meter with worded state", () => {
    const { rerender } = render(<WaterUsageGauge used={90} budget={150} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "90 of 150 L, within budget");
    expect(screen.getByText("60 L left of 150")).toBeInTheDocument();
    rerender(<WaterUsageGauge used={170} budget={150} />);
    expect(screen.getByText("20 L over the 150 L budget")).toBeInTheDocument();
  });
});

describe("EmissionsCategoryList", () => {
  it("sorts largest first with shares", () => {
    render(<EmissionsCategoryList categories={[{ id: "a", label: "Food", kg: 100 }, { id: "b", label: "Travel", kg: 300 }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Travel");
    expect(items[0]).toHaveTextContent("75%");
    expect(screen.getByText("400 kg total")).toBeInTheDocument();
  });
});

describe("EcoScoreBadge", () => {
  it("names tier and distance to next", () => {
    const { rerender } = render(<EcoScoreBadge score={47} />);
    expect(screen.getByText("Sprout")).toBeInTheDocument();
    expect(screen.getByText("3 points to Grove")).toBeInTheDocument();
    rerender(<EcoScoreBadge score={95} />);
    expect(screen.getByText("Top tier")).toBeInTheDocument();
  });
});

describe("EcoTipCard", () => {
  it("wraps and saves", async () => {
    const onSave = vi.fn();
    render(<EcoTipCard tips={[{ id: "1", title: "A", body: "a" }, { id: "2", title: "B", body: "b" }]} onSave={onSave} />);
    expect(screen.getByText("Tip 1 of 2")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByText("Tip 2 of 2")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave).toHaveBeenCalledWith({ id: "2", title: "B", body: "b" }, true);
    expect(screen.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("PledgeSliderRow", () => {
  it("changes, flags unsaved and commits", () => {
    const onCommit = vi.fn();
    render(<PledgeSliderRow label="Cut car trips" min={0} max={10} unit="per week" current={2} onCommit={onCommit} />);
    expect(screen.getByRole("button", { name: "Save pledge" })).toBeDisabled();
    fireEvent.change(screen.getByRole("slider", { name: "Cut car trips" }), { target: { value: "5" } });
    expect(screen.getByText(/unsaved change/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save pledge" }));
    expect(onCommit).toHaveBeenCalledWith(5);
    expect(screen.getByText("Pledged 5 per week")).toBeInTheDocument();
  });
});

describe("EcoHabitStreakStrip", () => {
  it("counts the streak ending today and toggles", async () => {
    const onToggle = vi.fn();
    render(<EcoHabitStreakStrip habit="No meat" onToggle={onToggle} days={[{ id: "1", label: "Mon", done: false }, { id: "2", label: "Tue", done: true }, { id: "3", label: "Wed", done: true }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("2 days in a row");
    await userEvent.click(screen.getByRole("button", { name: "Wed (today): done" }));
    expect(onToggle).toHaveBeenCalledWith("3", false);
    expect(screen.getByRole("status")).toHaveTextContent("No streak yet");
  });
});

describe("CommuteModeRow", () => {
  it("shows savings against the baseline and supports arrow keys", async () => {
    const onValueChange = vi.fn();
    render(<CommuteModeRow distanceKm={10} modes={[{ id: "car", label: "Car", kgPerKm: 0.17 }, { id: "bus", label: "Bus", kgPerKm: 0.09 }, { id: "bike", label: "Bike", kgPerKm: 0 }]} onValueChange={onValueChange} />);
    expect(screen.getByText("Baseline")).toBeInTheDocument();
    expect(screen.getByText("Saves 0.8 kg")).toBeInTheDocument();
    expect(screen.getByText("Saves 1.7 kg")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: /Bus/ }));
    expect(onValueChange).toHaveBeenLastCalledWith("bus");
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith("bike");
  });
});
