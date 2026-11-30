import { describe, expect, it, vi } from "vitest";
import { createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { PaymentCard } from "../src/components/payment-card";
import { WeatherTile } from "../src/components/weather-tile";
import { RecipeCard } from "../src/components/recipe-card";
import { StatCard } from "../src/components/stat-card";
import { StatCardWorker } from "../src/components/stat-card-worker";

describe("PaymentCard", () => {
  it("masks the number and flips", () => {
    const onChange = vi.fn();
    render(<PaymentCard bank="North Bank" last4="4471" holder="Jamie Lane" expires="09/29" cvv="318" onFlippedChange={onChange} />);
    expect(screen.getByText(/4471/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Flip for CVV" }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Show front" })).toHaveAttribute("aria-pressed", "true");
  });
});

const hours = [
  { label: "Now", temp: 27, light: 0.9 },
  { label: "12", temp: 29, light: 1 },
  { label: "19", temp: 24, light: 0.1 },
];
describe("WeatherTile", () => {
  it("scrubs with keys and buttons", () => {
    const onIndexChange = vi.fn();
    render(<WeatherTile place="Bengaluru" hours={hours} onIndexChange={onIndexChange} />);
    const slider = screen.getByRole("slider", { name: "Hour of day" });
    expect(slider).toHaveAttribute("aria-valuenow", "0");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(slider).toHaveAttribute("aria-valuenow", "1");
    fireEvent.keyDown(slider, { key: "End" });
    expect(slider).toHaveAttribute("aria-valuenow", "2");
    fireEvent.click(screen.getByRole("button", { name: "Now 27°" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(0);
  });
  it("clamps a controlled index", () => {
    render(<WeatherTile place="B" hours={hours} index={99} />);
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "2");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const StatCard = StatCardWorker;
  const series = [
    { range: "1D", value: "$48,210", delta: "+12.4%", trend: "up" as const, points: [1, 2, 3] },
    { range: "1M", value: "$1.21M", delta: "-3.6%", trend: "down" as const, points: [3, 2, 1] },
  ];
  it("swaps series and uses token trend colors", () => {
    const ref = createRef<HTMLDivElement>();
    render(<StatCard ref={ref} title="Revenue" series={series} />);
    expect(screen.getByText("$48,210")).toBeInTheDocument();
    expect(screen.getByText("+12.4%")).toHaveClass("text-success");
    fireEvent.click(screen.getByRole("button", { name: "1M" }));
    expect(screen.getByText("$1.21M")).toBeInTheDocument();
    expect(screen.getByText("-3.6%")).toHaveClass("text-destructive");
    expect(ref.current).not.toBeNull();
  });
});
