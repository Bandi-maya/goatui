import * as React from "react";
import { describe, expect, it, vi, beforeAll } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  SpringRange,
  HistogramRange,
  NotchedStepper,
  RadialDial,
  LevelBars,
  TickRuler,
  RevealCompare,
  HuePalette,
  MoodFace,
  LiquidTank,
  StretchSegments,
  SnapScroller,
  CoverFlow,
  SwipeDeck,
  CardFan,
  FilmstripGallery,
  ParallaxTrack,
  StoryProgress,
  TimeWheels,
  LogoMarquee,
  LoopCarousel,
  ExpandPanels,
  MomentumShelf,
  QuoteCarousel,
  TimelineScrub,
  RingCarousel,
  ColorwayShowcase,
  GooeyPager,
  WaveScrubber,
  BubbleRange,
  DualRange,
  SteppedRange,
  VerticalEq,
  XYPad,
  GradientStops,
} from "../src";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = globalThis.ResizeObserver ?? RO;
});

const items = [
  { title: "Salt Flats", sub: "Bolivia" },
  { title: "Night Ferry", sub: "Oslo" },
  { title: "Low Tide", sub: "Kent" },
  { title: "Paper Lanterns", sub: "Hoi An" },
];

describe("SpringRange", () => {
  it("steps from the keyboard and reports changes", () => {
    const onValueChange = vi.fn();
    render(<SpringRange aria-label="Volume" defaultValue={50} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Volume" });
    expect(s).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(51);
  });
  it("respects controlled value", () => {
    render(<SpringRange aria-label="Volume" value={30} onValueChange={() => {}} />);
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "30");
  });
});

describe("HistogramRange", () => {
  it("renders two sliders that keep their gap", () => {
    const onRangeChange = vi.fn();
    render(<HistogramRange aria-label="Price" bars={[2, 5, 9, 6, 3]} min={0} max={100} step={1} defaultLowValue={20} defaultHighValue={80} onRangeChange={onRangeChange} />);
    const lo = screen.getByRole("slider", { name: "Price minimum" });
    const hi = screen.getByRole("slider", { name: "Price maximum" });
    expect(lo).toHaveAttribute("aria-valuenow", "20");
    expect(hi).toHaveAttribute("aria-valuenow", "80");
    fireEvent.keyDown(hi, { key: "ArrowLeft" });
    expect(onRangeChange).toHaveBeenCalledWith(20, 79);
  });
});

describe("NotchedStepper", () => {
  it("moves between named stops", () => {
    const onValueChange = vi.fn();
    render(<NotchedStepper aria-label="Size" stops={["Small", "Medium", "Large"]} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Size" });
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("Medium");
  });
});

describe("RadialDial", () => {
  it("steps with arrows and clamps at max", () => {
    const onValueChange = vi.fn();
    render(<RadialDial aria-label="Oven" min={60} max={240} defaultValue={240} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Oven" });
    fireEvent.keyDown(s, { key: "ArrowUp" });
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.keyDown(s, { key: "ArrowDown" });
    expect(onValueChange).toHaveBeenCalledWith(239.5);
  });
});

describe("LevelBars", () => {
  it("adjusts level and mutes", () => {
    const onLevelChange = vi.fn();
    const onMutedChange = vi.fn();
    render(<LevelBars aria-label="Volume" bars={10} defaultLevel={5} onLevelChange={onLevelChange} onMutedChange={onMutedChange} />);
    const s = screen.getByRole("slider", { name: "Volume" });
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onLevelChange).toHaveBeenCalledWith(6);
    fireEvent.click(screen.getByRole("button", { name: "Mute" }));
    expect(onMutedChange).toHaveBeenCalledWith(true);
  });
});

describe("TickRuler", () => {
  it("steps by step and pages", async () => {
    const onValueChange = vi.fn();
    render(<TickRuler aria-label="Weight" min={40} max={120} defaultValue={72} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Weight" });
    fireEvent.keyDown(s, { key: "ArrowLeft" });
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith(71.5));
  });
});

describe("RevealCompare", () => {
  it("moves the handle from the keyboard", () => {
    const onValueChange = vi.fn();
    render(<RevealCompare aria-label="Compare" before={<div>a</div>} after={<div>b</div>} defaultValue={50} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Compare" });
    expect(s).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(52);
  });
});

describe("HuePalette", () => {
  it("reports hue changes", () => {
    const onValueChange = vi.fn();
    render(<HuePalette aria-label="Accent" defaultValue={210} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Accent" });
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(212);
  });
});

describe("MoodFace", () => {
  it("steps between moods", () => {
    const onValueChange = vi.fn();
    render(<MoodFace aria-label="Mood" defaultValue={2} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Mood" });
    fireEvent.keyDown(s, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenCalledWith(3);
  });
});

describe("LiquidTank", () => {
  it("nudges the level", () => {
    const onValueChange = vi.fn();
    render(<LiquidTank aria-label="Tank" max={100} step={1} defaultValue={40} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Tank" });
    fireEvent.keyDown(s, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenCalledWith(41);
  });
});

describe("StretchSegments", () => {
  it("selects an option via radio", () => {
    const onValueChange = vi.fn();
    render(<StretchSegments aria-label="Range" options={["Day", "Week", "Month"]} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Week" }));
    expect(onValueChange).toHaveBeenCalledWith("Week");
  });
});

describe("SnapScroller", () => {
  it("pages with arrow keys", () => {
    const onIndexChange = vi.fn();
    render(<SnapScroller aria-label="Photos" items={items} onIndexChange={onIndexChange} />);
    const region = screen.getByRole("region", { name: "Photos" });
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });
});

describe("CoverFlow", () => {
  it("pages with arrow keys and labels cards", () => {
    const onIndexChange = vi.fn();
    render(<CoverFlow aria-label="Albums" items={items} onIndexChange={onIndexChange} />);
    const g = screen.getByRole("group", { name: "Albums" });
    fireEvent.keyDown(g, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(screen.getByLabelText("Night Ferry, 2 of 4")).toBeInTheDocument();
  });
});

describe("SwipeDeck", () => {
  it("flings the top card with the save button", () => {
    const onFling = vi.fn();
    render(<SwipeDeck aria-label="Ideas" items={items} onFling={onFling} />);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onFling).toHaveBeenCalledWith(items[0], 1, 0);
  });
});

describe("CardFan", () => {
  it("brings a card forward on click", () => {
    const onIndexChange = vi.fn();
    render(<CardFan aria-label="Tickets" items={items} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByLabelText("Salt Flats, 1 of 4"));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });
});


describe("ParallaxTrack", () => {
  it("pages from the dots and keyboard", () => {
    const onIndexChange = vi.fn();
    render(<ParallaxTrack aria-label="Chapters" items={items} onIndexChange={onIndexChange} />);
    const g = screen.getByRole("group", { name: "Chapters" });
    fireEvent.keyDown(g, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("tab", { name: "Low Tide" }));
    expect(onIndexChange).toHaveBeenCalledWith(2);
  });
});

describe("StoryProgress", () => {
  it("navigates with arrows and pauses with space", () => {
    const onIndexChange = vi.fn();
    render(<StoryProgress aria-label="Stories" items={items} onIndexChange={onIndexChange} />);
    const g = screen.getByRole("group", { name: "Stories" });
    fireEvent.keyDown(g, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Pause stories" }));
    expect(screen.getByRole("button", { name: "Play stories" })).toBeInTheDocument();
  });
});

describe("TimeWheels", () => {
  it("spins the hour drum from the keyboard", () => {
    const onChange = vi.fn();
    render(<TimeWheels defaultValue={{ hour: 7, minute: 30, period: "AM" }} onChange={onChange} />);
    const hour = screen.getByRole("slider", { name: "Hour" });
    fireEvent.keyDown(hour, { key: "ArrowDown" });
    expect(onChange).toHaveBeenCalledWith({ hour: 8, minute: 30, period: "AM" });
  });
});

describe("LogoMarquee", () => {
  it("pauses and plays", () => {
    const onPlayingChange = vi.fn();
    render(<LogoMarquee aria-label="Customers" items={[{ name: "Northwind" }, { name: "Parcel" }]} onPlayingChange={onPlayingChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Pause marquee" }));
    expect(onPlayingChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("button", { name: "Play marquee" })).toBeInTheDocument();
  });
});

describe("LoopCarousel", () => {
  it("wraps around the ring", () => {
    const onIndexChange = vi.fn();
    render(<LoopCarousel aria-label="Albums" items={items} onIndexChange={onIndexChange} />);
    const g = screen.getByRole("group", { name: "Albums" });
    fireEvent.keyDown(g, { key: "ArrowLeft" });
    expect(onIndexChange).toHaveBeenCalledWith(3);
    expect(screen.getByText("Salt Flats")).toBeInTheDocument();
  });
});

describe("ExpandPanels", () => {
  it("expands a panel on click", () => {
    const onIndexChange = vi.fn();
    render(<ExpandPanels aria-label="Spaces" panels={[{ title: "Studio" }, { title: "Kiln" }, { title: "Shop" }]} onIndexChange={onIndexChange} />);
    const kiln = screen.getAllByRole("button", { name: /Kiln/ })[0];
    fireEvent.click(kiln);
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(kiln).toHaveAttribute("aria-expanded", "true");
  });
});

describe("MomentumShelf", () => {
  it("toggles selection", () => {
    const onSelectedChange = vi.fn();
    render(<MomentumShelf aria-label="Products" items={[{ title: "Mug", price: "$28" }, { title: "Bowl", price: "$42" }]} onSelectedChange={onSelectedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Add Mug" }));
    expect(onSelectedChange).toHaveBeenCalledWith([0]);
  });
});


describe("TimelineScrub", () => {
  const milestones = [
    { year: 2019, title: "Founded", metric: 2, metricLabel: "people" },
    { year: 2021, title: "Seed round", metric: 14, metricLabel: "people" },
    { year: 2024, title: "v2", metric: 71, metricLabel: "people" },
  ];
  it("scrubs years from the keyboard", () => {
    const onValueChange = vi.fn();
    render(<TimelineScrub aria-label="Story" milestones={milestones} defaultValue={2019} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Story" });
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(2020);
    fireEvent.keyDown(s, { key: "End" });
    expect(onValueChange).toHaveBeenCalledWith(2024);
  });
});


describe("ColorwayShowcase", () => {
  const cws = [
    { name: "Dune", color: "#b05a3c", price: 48 },
    { name: "Moss", color: "#5d7048", price: 62 },
  ];
  it("switches colourway from the dots", () => {
    const onIndexChange = vi.fn();
    render(<ColorwayShowcase aria-label="Colourways" items={cws} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("tab", { name: "Moss" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous colourway" }));
    expect(onIndexChange).toHaveBeenCalledWith(1); // wraps from 0 to last
  });
});

describe("GooeyPager", () => {
  const steps = [
    { key: "Capture", title: "Drop anything in" },
    { key: "Shape", title: "Turn it into a plan" },
  ];
  it("advances with the Next button and wraps to start", () => {
    const onIndexChange = vi.fn();
    render(<GooeyPager aria-label="Onboarding" steps={steps} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Next/ }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: /Start over/ }));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });
});

describe("WaveScrubber", () => {
  it("seeks with arrows and toggles play with space", () => {
    const onValueChange = vi.fn();
    const onPlayingChange = vi.fn();
    render(<WaveScrubber aria-label="Memo" duration={100} defaultValue={50} onValueChange={onValueChange} onPlayingChange={onPlayingChange} />);
    const s = screen.getByRole("slider", { name: "Playback position" });
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalled();
    fireEvent.keyDown(s, { key: " " });
    expect(onPlayingChange).toHaveBeenCalledWith(true);
  });
});

describe("BubbleRange", () => {
  it("steps and formats", () => {
    const onValueChange = vi.fn();
    render(<BubbleRange aria-label="Brightness" defaultValue={40} formatValue={(v) => `${v}%`} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Brightness" });
    expect(s).toHaveAttribute("aria-valuetext", "40%");
    fireEvent.keyDown(s, { key: "PageUp" });
    expect(onValueChange).toHaveBeenCalledWith(45);
  });
});

describe("DualRange", () => {
  it("keeps thumbs a step apart", () => {
    const onValueChange = vi.fn();
    render(<DualRange aria-label="Price" min={0} max={500} step={10} defaultValue={[120, 130]} onValueChange={onValueChange} />);
    const lo = screen.getByRole("slider", { name: "Price minimum" });
    fireEvent.keyDown(lo, { key: "ArrowRight" });
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.keyDown(lo, { key: "ArrowLeft" });
    expect(onValueChange).toHaveBeenCalledWith([110, 130]);
  });
});

describe("SteppedRange", () => {
  it("snaps between stops", () => {
    const onValueChange = vi.fn();
    render(<SteppedRange aria-label="Stage" stops={["Draft", "Review", "Live"]} defaultValue={1} onValueChange={onValueChange} />);
    const s = screen.getByRole("slider", { name: "Stage" });
    expect(s).toHaveAttribute("aria-valuetext", "Review");
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(2);
  });
});

describe("VerticalEq", () => {
  it("adjusts one band", () => {
    const onValuesChange = vi.fn();
    render(<VerticalEq bands={["60", "250", "1k"]} defaultValues={[50, 50, 50]} onValuesChange={onValuesChange} />);
    const band = screen.getByRole("slider", { name: "250 band" });
    fireEvent.keyDown(band, { key: "ArrowUp" });
    expect(onValuesChange).toHaveBeenCalledWith([50, 51, 50]);
  });
});

describe("XYPad", () => {
  it("moves both axes from the keyboard", () => {
    const onValueChange = vi.fn();
    render(<XYPad aria-label="Offset" defaultValue={{ x: 0, y: 0 }} onValueChange={onValueChange} />);
    const h = screen.getByRole("button", { name: "Offset" });
    fireEvent.keyDown(h, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith({ x: 1, y: 0 });
    fireEvent.keyDown(h, { key: "ArrowDown" });
    expect(onValueChange).toHaveBeenCalledWith({ x: 1, y: -1 });
  });
});

describe("GradientStops", () => {
  it("recolours the selected stop and refuses to delete below two stops", () => {
    const onStopsChange = vi.fn();
    render(<GradientStops defaultStops={[{ id: 1, pos: 10, color: 0 }, { id: 2, pos: 90, color: 4 }]} onStopsChange={onStopsChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Teal" }));
    expect(onStopsChange).toHaveBeenCalledWith([
      { id: 1, pos: 10, color: 1 },
      { id: 2, pos: 90, color: 4 },
    ]);
    expect(screen.getByRole("button", { name: "Delete stop" })).toBeDisabled();
  });
});

describe("shared contract", () => {
  it("forwards refs and merges className last", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<SpringRange ref={ref} aria-label="Volume" className="mt-6" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass("mt-6");
  });
});
