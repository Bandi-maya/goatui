import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ConditionsHeroTile } from "../src/components/conditions-hero-tile";
import { HourlyPrecipStrip } from "../src/components/hourly-precip-strip";
import { DailyForecastRangeRow } from "../src/components/daily-forecast-range-row";
import { AqiGauge } from "../src/components/aqi-gauge";
import { UvIndexScale } from "../src/components/uv-index-scale";
import { HumidityPressurePair } from "../src/components/humidity-pressure-pair";

describe("ConditionsHeroTile", () => {
  it("writes temperature and extremes", () => {
    render(<ConditionsHeroTile location="Pune" temperature={28.4} condition="Partly cloudy" high={31} low={22} feelsLike={30} />);
    expect(screen.getByRole("region", { name: "Current conditions in Pune" })).toBeInTheDocument();
    expect(screen.getByLabelText("28 degrees Celsius")).toBeInTheDocument();
    expect(screen.getByText("Feels like 30°")).toBeInTheDocument();
  });
  it("says Fahrenheit", () => {
    render(<ConditionsHeroTile location="Austin" temperature={90} unit="F" condition="Sunny" />);
    expect(screen.getByLabelText("90 degrees Fahrenheit")).toBeInTheDocument();
  });
});

describe("HourlyPrecipStrip", () => {
  it("labels each hour with the chance", () => {
    render(<HourlyPrecipStrip hours={[{ label: "3 PM", temperature: 18, chance: 40 }, { label: "4 PM", temperature: 17, chance: 130 }]} />);
    expect(screen.getByRole("region", { name: "Hourly forecast" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByLabelText("3 PM, 18°, 40% chance of precipitation")).toBeInTheDocument();
    expect(screen.getByLabelText("4 PM, 17°, 100% chance of precipitation")).toBeInTheDocument();
  });
});

describe("DailyForecastRangeRow", () => {
  it("names the range and places the bar", () => {
    const { container } = render(<DailyForecastRangeRow day="Tue" condition="Rain" low={10} high={20} weekLow={0} weekHigh={40} />);
    expect(screen.getByRole("group", { name: "Tue, Rain, low 10°, high 20°" })).toBeInTheDocument();
    const bar = container.querySelector<HTMLElement>("span[style]")!;
    expect(bar.style.left).toBe("25%");
    expect(bar.style.width).toBe("25%");
  });
});

describe("AqiGauge", () => {
  it.each([[42, "Good"], [100, "Moderate"], [130, "Unhealthy for sensitive groups"], [180, "Unhealthy"], [250, "Very unhealthy"], [400, "Hazardous"]])("AQI %i is %s", (v, word) => {
    render(<AqiGauge value={v} />);
    expect(screen.getByText(word, { selector: "p" })).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", `${v}, ${word}`);
  });
  it("clamps", () => {
    render(<AqiGauge value={900} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "500");
  });
});

describe("UvIndexScale", () => {
  it.each([[1, "Low"], [4, "Moderate"], [7, "High"], [9, "Very high"], [13, "Extreme"]])("UV %i is %s", (v, word) => {
    render(<UvIndexScale value={v} />);
    expect(screen.getByText(word, { selector: "p" })).toBeInTheDocument();
  });
});

describe("HumidityPressurePair", () => {
  it("shows both with the trend word", () => {
    render(<HumidityPressurePair humidity={64} pressure={1012.4} trend="falling" />);
    expect(screen.getByText("Humidity").tagName).toBe("DT");
    expect(screen.getByText("64%")).toBeInTheDocument();
    expect(screen.getByText("Falling")).toBeInTheDocument();
  });
  it("formats inHg to two decimals", () => {
    render(<HumidityPressurePair humidity={50} pressure={29.92} pressureUnit="inHg" />);
    expect(screen.getByText("29.92", { exact: false })).toBeInTheDocument();
  });
});
