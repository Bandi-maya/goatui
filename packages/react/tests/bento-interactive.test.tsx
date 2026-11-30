// jsdom lacks IntersectionObserver; framer-motion's in-view animations need it.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
(globalThis as Record<string, unknown>).IntersectionObserver ??= IntersectionObserverStub;

import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MovingBento } from "../src/components/moving-bento";
import { MagnifiedBento } from "../src/components/magnified-bento";
import { TabbedBentoCard } from "../src/components/tabbed-bento-card";
import { LiveCellsBento } from "../src/components/live-cells-bento";
import { IntegrationsHubBento } from "../src/components/integrations-hub-bento";
import { MockupBento } from "../src/components/mockup-bento";
import { DotFieldBento } from "../src/components/dot-field-bento";
import { ShiftRevealBento } from "../src/components/shift-reveal-bento";
import { WaveformPlayerBento } from "../src/components/waveform-player-bento";
import { BentoMosaicGrid } from "../src/components/bento-mosaic-grid";
import { BentoHeatmap } from "../src/components/bento-heatmap";
import { WeatherBento } from "../src/components/weather-bento";
import { ScheduleBento } from "../src/components/schedule-bento";
import { StatusBento } from "../src/components/status-bento";
import { FocusTimerBento } from "../src/components/focus-timer-bento";

describe("MovingBento", () => {
  it("renders custom sets", () => {
    render(<MovingBento sets={[[{ title: "Marquee card", body: "body" }]]} />);
    expect(screen.getByRole("region", { name: "Moving bento" })).toBeInTheDocument();
    expect(screen.getAllByText("Marquee card").length).toBeGreaterThan(0);
  });
});

describe("MagnifiedBento", () => {
  it("renders custom title and chips", () => {
    render(<MagnifiedBento title="Lens title" chips={["chip-a", "chip-b"]} />);
    expect(screen.getByRole("region", { name: "Magnified bento" })).toBeInTheDocument();
    expect(screen.getByText("Lens title")).toBeInTheDocument();
    expect(screen.getAllByText("chip-a").length).toBeGreaterThan(0);
  });
});

describe("TabbedBentoCard", () => {
  it("switches tabs and reports the change", async () => {
    const user = userEvent.setup();
    const onTabChange = vi.fn();
    render(
      <TabbedBentoCard
        tabs={[
          { id: "preview", label: "Preview" },
          { id: "stats", label: "Stats" },
        ]}
        onTabChange={onTabChange}
      />
    );
    expect(screen.getByRole("region", { name: "Tabbed bento card" })).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Stats" }));
    expect(onTabChange).toHaveBeenCalledWith("stats");
  });
});

describe("LiveCellsBento", () => {
  it("renders custom title and status", () => {
    render(<LiveCellsBento title="Pulse title" statusText="all good" />);
    expect(screen.getByRole("region", { name: "Live cells bento" })).toBeInTheDocument();
    expect(screen.getByText("Pulse title")).toBeInTheDocument();
    expect(screen.getByText(/all good/)).toBeInTheDocument();
  });
});

describe("IntegrationsHubBento", () => {
  it("renders custom integrations", () => {
    render(<IntegrationsHubBento integrations={["AlphaApp", "BetaApp"]} />);
    expect(screen.getByRole("region", { name: "Integrations hub bento" })).toBeInTheDocument();
    expect(screen.getAllByText("AlphaApp").length).toBeGreaterThan(0);
  });
});

describe("MockupBento", () => {
  it("renders custom window url and catalog title", () => {
    render(<MockupBento windowUrl="goatui.dev/x" catalogTitle="My catalog" />);
    expect(screen.getByRole("region", { name: "Library preview bento" })).toBeInTheDocument();
    expect(screen.getByText(/goatui\.dev\/x/)).toBeInTheDocument();
    expect(screen.getByText("My catalog")).toBeInTheDocument();
  });
});

describe("DotFieldBento", () => {
  it("renders custom feature text", () => {
    render(<DotFieldBento featureTitle="Dot title" statValue="42" />);
    expect(screen.getByRole("region", { name: "Dot field bento" })).toBeInTheDocument();
    expect(screen.getByText("Dot title")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
  });
});

describe("ShiftRevealBento", () => {
  it("renders custom tiles", () => {
    render(<ShiftRevealBento tiles={[{ title: "Hover me", text: "hidden" } as never]} />);
    expect(screen.getByRole("region", { name: "Shift reveal bento" })).toBeInTheDocument();
    expect(screen.getByText("Hover me")).toBeInTheDocument();
  });
});

describe("WaveformPlayerBento", () => {
  it("renders custom track info", () => {
    render(<WaveformPlayerBento trackTitle="Song X" trackArtist="Artist Y" />);
    expect(screen.getByRole("region", { name: "Audio player bento" })).toBeInTheDocument();
    expect(screen.getByText("Song X")).toBeInTheDocument();
    expect(screen.getByText("Artist Y")).toBeInTheDocument();
  });
});

describe("BentoMosaicGrid", () => {
  it("renders custom cells", () => {
    render(<BentoMosaicGrid cells={[{ kind: "note", title: "Note cell", text: "note text", c: 1, r: 1 }]} />);
    expect(screen.getByRole("region", { name: "Travel journal mosaic" })).toBeInTheDocument();
    expect(screen.getByText("Note cell")).toBeInTheDocument();
  });
});

describe("BentoHeatmap", () => {
  it("renders custom title and unit", () => {
    render(<BentoHeatmap title="Commits" unit="commits" />);
    expect(screen.getByRole("region", { name: "Activity heatmap" })).toBeInTheDocument();
    expect(screen.getByText("Commits")).toBeInTheDocument();
  });
});

describe("WeatherBento", () => {
  it("renders custom place and temperature", () => {
    render(<WeatherBento place="Mysuru" temp={31} condition="Sunny" />);
    expect(screen.getByRole("region", { name: "Weather" })).toBeInTheDocument();
    expect(screen.getByText("Mysuru")).toBeInTheDocument();
    expect(screen.getAllByText(/31/).length).toBeGreaterThan(0);
  });
});

describe("ScheduleBento", () => {
  it("renders month, today highlight and events", () => {
    render(<ScheduleBento monthLabel="December 2026" events={[{ day: "Today", time: "10:00", title: "Standup", tag: "Team" }]} />);
    expect(screen.getByRole("region", { name: "Schedule" })).toBeInTheDocument();
    expect(screen.getByText("December 2026")).toBeInTheDocument();
    expect(screen.getByText("Standup")).toBeInTheDocument();
  });
  it("forwards the ref", () => {
    const ref = createRef<HTMLElement>();
    render(<ScheduleBento ref={ref} />);
    expect(ref.current?.tagName).toBe("SECTION");
  });
});

describe("StatusBento", () => {
  it("renders services and uptime", () => {
    render(<StatusBento services={[{ name: "Queue", uptime: "99.9%" }]} />);
    expect(screen.getByRole("region", { name: "System status" })).toBeInTheDocument();
    expect(screen.getByText("Queue")).toBeInTheDocument();
    expect(screen.getByText("99.9%")).toBeInTheDocument();
  });
});

describe("FocusTimerBento", () => {
  it("starts and pauses the timer", async () => {
    const user = userEvent.setup();
    render(<FocusTimerBento sessionLength={1500} />);
    expect(screen.getByRole("region", { name: "Focus timer" })).toBeInTheDocument();
    const start = screen.getByRole("button", { name: "Start timer" });
    await user.click(start);
    expect(screen.getByRole("button", { name: "Pause timer" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Pause timer" }));
    expect(screen.getByRole("button", { name: "Start timer" })).toBeInTheDocument();
  });
});
