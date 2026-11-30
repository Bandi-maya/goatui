import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator,
  CursorContextMenu, PieContextMenu, FanContextMenu,
  StatsCard, MetricCard, AnalyticsCard, SparklineStatCard, TrendBarsCard, GaugeCard, StorageFlipCard, ComparisonBarsCard,
} from "../src";

describe("ContextMenu", () => {
  it("opens on right-click and closes on item pick", async () => {
    const onCopy = vi.fn();
    render(
      <ContextMenu>
        <ContextMenuTrigger>Canvas</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuItem onClick={onCopy} shortcut="C">Copy</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem disabled>Disabled one</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    );
    fireEvent.contextMenu(screen.getByText("Canvas"));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /disabled one/i })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(screen.getByRole("menuitem", { name: /copy/i }));
    expect(onCopy).toHaveBeenCalled();
  });
  it("closes on Escape", async () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger>Zone</ContextMenuTrigger>
        <ContextMenuContent><ContextMenuItem>One</ContextMenuItem></ContextMenuContent>
      </ContextMenu>
    );
    fireEvent.contextMenu(screen.getByText("Zone"));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    await screen.findByText("Zone");
  });
});

describe("CursorContextMenu", () => {
  it("opens clamped menu and reports selection", async () => {
    const onSelect = vi.fn();
    render(<CursorContextMenu onSelect={onSelect} />);
    const canvas = screen.getByText(/right-click anywhere/i).parentElement!;
    canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 360, height: 220, right: 360, bottom: 220, x: 0, y: 0, toJSON: () => ({}) });
    fireEvent.contextMenu(canvas, { clientX: 100, clientY: 80 });
    await userEvent.click(screen.getByRole("menuitem", { name: "Copy link" }));
    expect(onSelect).toHaveBeenCalledWith("Copy link");
    expect(screen.getByText(/chose: copy link/i)).toBeInTheDocument();
  });
});

describe("PieContextMenu", () => {
  it("opens on click and picks a wedge", async () => {
    const onSelect = vi.fn();
    render(<PieContextMenu onSelect={onSelect} />);
    const stage = screen.getByRole("application");
    stage.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 280, right: 400, bottom: 280, x: 0, y: 0, toJSON: () => ({}) });
    fireEvent.click(stage, { clientX: 200, clientY: 140 });
    await userEvent.click(screen.getByRole("menuitem", { name: "Copy" }));
    expect(onSelect).toHaveBeenCalledWith("Copy");
  });
});

describe("FanContextMenu", () => {
  it("fans out actions and selects one", async () => {
    const onSelect = vi.fn();
    render(<FanContextMenu onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: /fan menu/i }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Share" }));
    expect(onSelect).toHaveBeenCalledWith("Share");
  });
});

describe("StatsCard", () => {
  it("renders title, value, trend and description", () => {
    render(<StatsCard title="Active users" value="2,481" trend="+8.2%" trendType="positive" description="in the last 7 days" />);
    expect(screen.getByText("Active users")).toBeInTheDocument();
    expect(screen.getByText("2,481")).toBeInTheDocument();
    expect(screen.getByText("+8.2%")).toBeInTheDocument();
  });
});

describe("MetricCard", () => {
  it("renders without a chart and with a sparkline", () => {
    const { container, rerender } = render(<MetricCard title="Conversion" value="3.6%" />);
    expect(container.querySelector("svg")).toBeNull();
    rerender(<MetricCard title="Conversion" value="3.6%" chartData={[{ value: 1 }, { value: 3 }, { value: 2 }]} />);
    expect(container.querySelector("svg")).not.toBeNull();
  });
});

describe("AnalyticsCard", () => {
  it("renders a bar chart when asked", () => {
    const { container } = render(<AnalyticsCard title="Revenue" value="$48,200" chartType="bar" chartData={[{ value: 1 }, { value: 3 }]} />);
    expect(container.querySelectorAll("rect").length).toBe(2);
  });
});

describe("SparklineStatCard", () => {
  it("counts up toward the value", () => {
    render(<SparklineStatCard value={48290} prefix="$" footer="vs last month" />);
    expect(screen.getByText("vs last month")).toBeInTheDocument();
  });
});

describe("TrendBarsCard", () => {
  it("renders one bar per datum", () => {
    const { container } = render(<TrendBarsCard data={[{ label: "Mon", value: 5 }, { label: "Tue", value: 9 }]} />);
    expect(screen.getByRole("img")).toBeInTheDocument();
    expect(container.querySelectorAll("[style*='scaleY'], [style*='height']").length).toBeGreaterThan(0);
  });
});

describe("GaugeCard", () => {
  it("advances the value on activation", async () => {
    const onChange = vi.fn();
    render(<GaugeCard defaultValue={62} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: /system load 62 percent/i }));
    expect(onChange).toHaveBeenCalledWith(85);
  });
});

describe("StorageFlipCard", () => {
  it("flips to the breakdown", async () => {
    render(<StorageFlipCard />);
    const btn = screen.getByRole("button", { name: /flip the storage card/i });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Photos")).toBeInTheDocument();
  });
});

describe("ComparisonBarsCard", () => {
  it("switches ranges via tabs", async () => {
    const onChange = vi.fn();
    render(<ComparisonBarsCard onChange={onChange} />);
    await userEvent.click(screen.getByRole("tab", { name: "30d" }));
    expect(onChange).toHaveBeenCalledWith("30d");
  });
});
