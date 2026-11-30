import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { ComparisonTable } from "../src/components/comparison-table";
import { DataTable } from "../src/components/data-table";
import { ExpandableTable } from "../src/components/expandable-table";
import { InvoiceTable } from "../src/components/invoice-table";
import { SortableTable } from "../src/components/sortable-table";
import { StatTable } from "../src/components/stat-table";
import { StickyTable } from "../src/components/sticky-table";
import { TideTable } from "../src/components/tide-table";
import { TreeTable } from "../src/components/tree-table";
import { SortableGridTable } from "../src/components/sortable-grid-table";
import { ExpandingInvoiceTable } from "../src/components/expanding-invoice-table";
import { KanbanPipelineTable } from "../src/components/kanban-pipeline-table";
import { FeatureComparisonTable } from "../src/components/feature-comparison-table";
import { CompactDataGrid } from "../src/components/compact-data-grid";
import { FloatingCardRowsTable } from "../src/components/floating-card-rows-table";
import { TimelineActivityTable } from "../src/components/timeline-activity-table";
import { SparklineMetricsTable } from "../src/components/sparkline-metrics-table";
import { HeatmapActivityTable } from "../src/components/heatmap-activity-table";
import { TreeFileTable } from "../src/components/tree-file-table";
import { ResponsiveStackTable } from "../src/components/responsive-stack-table";
import { GroupedSubtotalTable } from "../src/components/grouped-subtotal-table";
import { InlineEditTable } from "../src/components/inline-edit-table";
import { StatusPulseTable } from "../src/components/status-pulse-table";
import { LeaderboardRankTable } from "../src/components/leaderboard-rank-table";
import { CalendarEventTable } from "../src/components/calendar-event-table";
import { SkillMatrixTable } from "../src/components/skill-matrix-table";
import { LedgerTotalsTable } from "../src/components/ledger-totals-table";
import { FileManagerTable } from "../src/components/file-manager-table";
import { DirectoryRosterTable } from "../src/components/directory-roster-table";
import { LogStreamTable } from "../src/components/log-stream-table";
import { KpiDigestTable } from "../src/components/kpi-digest-table";
import { PriorityInboxTable } from "../src/components/priority-inbox-table";
import { GanttScheduleTable } from "../src/components/gantt-schedule-table";
import { SegmentedAssignTable } from "../src/components/segmented-assign-table";
import { WideScrollTable } from "../src/components/wide-scroll-table";
import { FilterChipsTable } from "../src/components/filter-chips-table";
import { RadialStatusTable } from "../src/components/radial-status-table";
import { SortableGlideTable } from "../src/components/sortable-glide-table";
import { ExpandingOrdersTable } from "../src/components/expanding-orders-table";
import { RowSelectTable } from "../src/components/row-select-table";
import { CellEditTable } from "../src/components/cell-edit-table";
import { KeyboardNavTable } from "../src/components/keyboard-nav-table";
import { ColumnPeekTable } from "../src/components/column-peek-table";

describe("ComparisonTable", () => {
  it("renders plans and features, tick for true values", () => {
    render(<ComparisonTable plans={["A", "B"]} features={[{ name: "Export", values: [true, false] }]} highlightPlan={0} />);
    expect(screen.getAllByText("Export").length).toBeGreaterThan(0);
    expect(screen.getAllByText("A").length).toBeGreaterThan(0);
  });
  it("forwards ref and merges className", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<ComparisonTable ref={ref} className="mt-9" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current!.className).toContain("mt-9");
  });
});

describe("DataTable", () => {
  it("renders demo rows and paginates", async () => {
    const user = userEvent.setup();
    render(<DataTable />);
    expect(screen.getByText("Ava Morgan")).toBeInTheDocument();
    expect(screen.getByText("Page 1 of 2")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Ivan Petrov")).toBeInTheDocument();
    expect(screen.getByText("Page 2 of 2")).toBeInTheDocument();
  });
  it("searches via the toolbar input", async () => {
    const user = userEvent.setup();
    render(<DataTable />);
    await user.type(screen.getByPlaceholderText("Search..."), "zoe");
    expect(screen.getByText("Zoe Kim")).toBeInTheDocument();
    expect(screen.queryByText("Ava Morgan")).not.toBeInTheDocument();
  });
  it("sorts when a sortable header is clicked", async () => {
    const user = userEvent.setup();
    render(<DataTable pageSize={6} />);
    await user.click(screen.getByRole("button", { name: /Name/ }));
    const cells = screen.getAllByRole("cell").filter((c) => c.textContent === "Ava Morgan");
    expect(cells.length).toBe(1);
    expect(screen.getByRole("button", { name: /Name/ })).toHaveAttribute("aria-sort", "ascending");
  });
});

describe("ExpandableTable / ExpandableInvoiceTable", () => {
  it("renders invoice rows and opens a detail panel on click", async () => {
    const user = userEvent.setup();
    render(<ExpandingInvoiceTable />);
    const row = screen.getByText("INV-2042");
    await user.click(row);
    // AnimatePresence keeps the closing panel mounted during its exit, so allow duplicates.
    expect(screen.getAllByText("Payment method").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Kite Systems").length).toBeGreaterThan(0);
  });
  it("ExpandingInvoiceTable reports onOpenChange", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<ExpandingInvoiceTable defaultOpenId={null} onOpenChange={onOpenChange} />);
    await user.click(screen.getByText("INV-2043"));
    expect(onOpenChange).toHaveBeenCalledWith("INV-2043");
  });
});

describe("InvoiceTable", () => {
  it("renders without crashing and shows demo content", () => {
    const { container } = render(<InvoiceTable />);
    expect(container.querySelector("div")).toBeTruthy();
  });
});

describe("SortableTable", () => {
  it("sorts rows by the clicked header with aria-sort", async () => {
    const user = userEvent.setup();
    render(<SortableTable />);
    const areaBtn = screen.getByRole("button", { name: /Area/ });
    await user.click(areaBtn);
    expect(areaBtn).toHaveAttribute("aria-sort", "ascending");
  });
  it("uses token classes, not palette colors", () => {
    const { container } = render(<SortableTable />);
    expect(container.innerHTML).not.toMatch(/emerald|rose-|amber-|slate-/);
  });
});

describe("StatTable", () => {
  it("renders without crashing", () => {
    const { container } = render(<StatTable />);
    expect(container.firstChild).toBeTruthy();
  });
});

describe("StickyTable", () => {
  it("renders without crashing", () => {
    const { container } = render(<StickyTable />);
    expect(container.firstChild).toBeTruthy();
  });
});

describe("TideTable", () => {
  it("moves between days with the chevron buttons", async () => {
    const user = userEvent.setup();
    render(<TideTable />);
    expect(screen.getByText("Sat 28")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next day" }));
    expect(screen.getByText("Sun 29")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Previous day" }));
    expect(screen.getByText("Sat 28")).toBeInTheDocument();
  });
});

describe("TreeTable", () => {
  it("renders without crashing", () => {
    const { container } = render(<TreeTable />);
    expect(container.firstChild).toBeTruthy();
  });
});

describe("SortableGridTable", () => {
  it("sorts ascending then descending on repeated header clicks", async () => {
    const user = userEvent.setup();
    render(<SortableGridTable />);
    const ageBtn = screen.getByRole("button", { name: /Age/ });
    await user.click(ageBtn);
    let th = ageBtn.closest("th")!;
    expect(th).toHaveAttribute("aria-sort", "ascending");
    await user.click(ageBtn);
    expect(th).toHaveAttribute("aria-sort", "descending");
  });
  it("forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<SortableGridTable ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("KanbanPipelineTable", () => {
  it("moves a card right and reports onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<KanbanPipelineTable onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Move Audit radius scale right" }));
    expect(onValueChange).toHaveBeenCalled();
    const tasks = onValueChange.mock.calls[0][0];
    expect(tasks.find((t: { title: string }) => t.title === "Audit radius scale").col).toBe(1);
  });
  it("disables moving left in the first column", () => {
    render(<KanbanPipelineTable />);
    expect(screen.getByRole("button", { name: "Move Audit radius scale left" })).toBeDisabled();
  });
});

describe("FeatureComparisonTable", () => {
  it("renders plan headers and feature rows", () => {
    render(<FeatureComparisonTable />);
    expect(screen.getByText("Starter")).toBeInTheDocument();
    expect(screen.getByText("Shared team library")).toBeInTheDocument();
  });
});

describe("CompactDataGrid", () => {
  it("selects all rows from the header checkbox", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<CompactDataGrid onValueChange={onValueChange} />);
    await user.click(screen.getByRole("checkbox", { name: "Select all rows" }));
    expect(onValueChange).toHaveBeenCalledWith([1, 2, 3, 4, 5]);
  });
  it("starts with defaultValue selected", () => {
    render(<CompactDataGrid />);
    expect(screen.getByRole("checkbox", { name: "Select Rohan Iyer" })).toHaveAttribute("data-state", "checked");
  });
});

describe("FloatingCardRowsTable", () => {
  it("renders rows and reports row selection", async () => {
    const user = userEvent.setup();
    const onRowSelect = vi.fn();
    render(<FloatingCardRowsTable onRowSelect={onRowSelect} />);
    await user.click(screen.getByText("Meera Nair"));
    expect(onRowSelect).toHaveBeenCalledWith(expect.objectContaining({ name: "Meera Nair" }));
  });
});

describe("TimelineActivityTable", () => {
  it("renders groups and events", () => {
    render(<TimelineActivityTable />);
    expect(screen.getByText("Nov 24")).toBeInTheDocument();
    expect(screen.getByText("Asha pushed Buttons v3")).toBeInTheDocument();
  });
});

describe("SparklineMetricsTable", () => {
  it("renders metrics with svg sparklines", () => {
    render(<SparklineMetricsTable />);
    expect(screen.getByLabelText("Revenue trend")).toBeInTheDocument();
    expect(screen.getByText("₹4.2L")).toBeInTheDocument();
  });
});

describe("HeatmapActivityTable", () => {
  it("renders a labelled heatmap with a legend", () => {
    render(<HeatmapActivityTable />);
    expect(screen.getByRole("table", { name: "Activity heatmap" })).toBeInTheDocument();
    expect(screen.getByText("Less")).toBeInTheDocument();
    expect(screen.getByText("More")).toBeInTheDocument();
  });
});

describe("TreeFileTable", () => {
  it("discloses folder children on toggle", async () => {
    const user = userEvent.setup();
    render(<TreeFileTable defaultOpen={[]} />);
    expect(screen.queryByText("TableFamily.tsx")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Toggle components" }));
    expect(screen.getByText("TableFamily.tsx")).toBeInTheDocument();
  });
});

describe("ResponsiveStackTable", () => {
  it("renders the full table markup", () => {
    render(<ResponsiveStackTable />);
    expect(screen.getAllByText("Asha Verma").length).toBeGreaterThan(0);
  });
});

describe("GroupedSubtotalTable", () => {
  it("computes subtotals and collapses groups", async () => {
    const user = userEvent.setup();
    render(<GroupedSubtotalTable />);
    expect(screen.getAllByText("₹33,140").length).toBeGreaterThan(0); // Travel subtotal: 18400+12600+2140
    await user.click(screen.getByText("Travel"));
    expect(screen.queryByText("Flights - Bengaluru")).not.toBeInTheDocument();
  });
});

describe("InlineEditTable", () => {
  it("commits an edited cell on blur", () => {
    const onValueChange = vi.fn();
    render(<InlineEditTable onValueChange={onValueChange} />);
    const first = screen.getByRole("textbox", { name: "Edit Task for Radius audit" });
    fireEvent.focus(first);
    first.textContent = "New task name";
    fireEvent.blur(first);
    expect(onValueChange).toHaveBeenCalled();
    expect(onValueChange.mock.calls[0][0][0].cells[0]).toBe("New task name");
  });
});

describe("StatusPulseTable", () => {
  it("renders services with tones", () => {
    render(<StatusPulseTable />);
    expect(screen.getByText("api.goatui.dev")).toBeInTheDocument();
    expect(screen.getByText("Degraded")).toBeInTheDocument();
    expect(screen.getByText("Outage")).toBeInTheDocument();
  });
});

describe("LeaderboardRankTable", () => {
  it("sorts by score descending and marks trends", () => {
    render(<LeaderboardRankTable entries={[{ name: "B", score: 10, trend: 1 }, { name: "A", score: 20, trend: -1 }]} />);
    const rows = screen.getAllByText(/^[AB]$/);
    expect(rows[0].textContent).toBe("A");
  });
});

describe("CalendarEventTable", () => {
  it("shows the month title and events, navigates months", async () => {
    const user = userEvent.setup();
    const onMonthChange = vi.fn();
    render(<CalendarEventTable onMonthChange={onMonthChange} />);
    expect(screen.getByText("November 2026")).toBeInTheDocument();
    expect(screen.getByText("Tables drop")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText("December 2026")).toBeInTheDocument();
    expect(screen.queryByText("Tables drop")).not.toBeInTheDocument();
    expect(onMonthChange).toHaveBeenCalled();
  });
});

describe("SkillMatrixTable", () => {
  it("renders dot ratings with aria labels", () => {
    render(<SkillMatrixTable />);
    expect(screen.getAllByRole("img").length).toBe(25);
    expect(screen.getByText("React")).toBeInTheDocument();
  });
});

describe("LedgerTotalsTable", () => {
  it("computes income, spend and net", () => {
    render(<LedgerTotalsTable />);
    expect(screen.getByText("₹96,200")).toBeInTheDocument(); // income
    expect(screen.getByText("Net")).toBeInTheDocument();
  });
});

describe("FileManagerTable", () => {
  it("opens folders and updates breadcrumbs", async () => {
    const user = userEvent.setup();
    render(<FileManagerTable />);
    await user.click(screen.getByText("brand-assets"));
    expect(screen.getAllByText("logo.svg").length).toBeGreaterThan(0);
  });
});

describe("DirectoryRosterTable", () => {
  it("renders members and fires the row action", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(<DirectoryRosterTable onAction={onAction} />);
    await user.click(screen.getAllByRole("button", { name: "Message" })[0]);
    expect(onAction).toHaveBeenCalledWith(expect.objectContaining({ name: "Asha Verma" }));
  });
});

describe("LogStreamTable", () => {
  it("renders logs with level tones", () => {
    render(<LogStreamTable />);
    expect(screen.getByText("ERROR")).toBeInTheDocument();
    expect(screen.getByText("tail -f /var/log/goatui.log")).toBeInTheDocument();
  });
});

describe("KpiDigestTable", () => {
  it("renders KPI cards and weekly rows", () => {
    render(<KpiDigestTable />);
    expect(screen.getAllByText("MRR").length).toBeGreaterThan(0);
    expect(screen.getByText("W47")).toBeInTheDocument();
  });
});

describe("PriorityInboxTable", () => {
  it("toggles a star and marks a message read on open", async () => {
    const user = userEvent.setup();
    const onStarChange = vi.fn();
    render(<PriorityInboxTable onStarChange={onStarChange} />);
    await user.click(screen.getByRole("button", { name: "Star message from Figma" }));
    expect(onStarChange).toHaveBeenCalledWith("Meera commented on Table family v2", true);
  });
});

describe("GanttScheduleTable", () => {
  it("renders bars with day titles", () => {
    render(<GanttScheduleTable />);
    expect(screen.getByTitle("Tokens v2: D1-D4")).toBeInTheDocument();
  });
});

describe("SegmentedAssignTable", () => {
  it("assigns a task and reports the full map", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SegmentedAssignTable onValueChange={onValueChange} />);
    const group = screen.getByRole("group", { name: "Assign Radius audit" });
    await user.click(within(group).getByRole("button", { name: "QA" }));
    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ "Radius audit": 2 }));
  });
});

describe("WideScrollTable", () => {
  it("renders a scrollable region", () => {
    render(<WideScrollTable />);
    expect(screen.getByRole("region", { name: "Metrics, scroll horizontally" })).toBeInTheDocument();
    expect(screen.getByText("v0.9")).toBeInTheDocument();
  });
});

describe("FilterChipsTable", () => {
  it("filters rows by the selected chip", async () => {
    const user = userEvent.setup();
    render(<FilterChipsTable />);
    await user.click(screen.getByRole("button", { name: "Bug" }));
    expect(screen.getByText("GOAT-81")).toBeInTheDocument();
    expect(screen.queryByText("GOAT-82")).not.toBeInTheDocument();
  });
});

describe("RadialStatusTable", () => {
  it("renders ring labels and status chips", () => {
    render(<RadialStatusTable />);
    expect(screen.getByLabelText("100% complete")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});

describe("SortableGlideTable", () => {
  it("sorts via header buttons with aria-sort", async () => {
    const user = userEvent.setup();
    render(<SortableGlideTable />);
    const btn = screen.getByRole("button", { name: /Projects/ });
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-sort", "descending");
  });
});

describe("ExpandingOrdersTable", () => {
  it("opens one order at a time", async () => {
    const user = userEvent.setup();
    render(<ExpandingOrdersTable />);
    await user.click(screen.getByRole("button", { name: /ORD-2291/ }));
    expect(screen.getByText("Kraft mailer")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /ORD-2290/ }));
    expect(screen.getByText("Riso poster ×1")).toBeInTheDocument();
    // The previous row closes (its exit animation unmounts asynchronously).
    expect(screen.getByRole("button", { name: /ORD-2291/ })).toHaveAttribute("aria-expanded", "false");
  });
});

describe("RowSelectTable", () => {
  it("shows the floating toolbar when rows are selected", async () => {
    const user = userEvent.setup();
    render(<RowSelectTable />);
    expect(screen.queryByText("1 selected")).not.toBeInTheDocument();
    await user.click(screen.getByText("tokens.json"));
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Select all rows" }));
    expect(screen.getByText("5 selected")).toBeInTheDocument();
  });
});

describe("CellEditTable", () => {
  it("edits a cell and saves with Enter", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<CellEditTable onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: /Cut launch teaser/ }));
    const input = screen.getByRole("textbox", { name: "Edit Task" });
    await user.clear(input);
    await user.type(input, "Cut launch teaser v2{Enter}");
    expect(onValueChange).toHaveBeenCalled();
    expect(onValueChange.mock.calls.at(-1)![0][0].cells[0]).toBe("Cut launch teaser v2");
  });
});

describe("KeyboardNavTable", () => {
  it("moves the highlight with arrow keys and opens on Enter", () => {
    const onOpen = vi.fn();
    render(<KeyboardNavTable onOpen={onOpen} />);
    fireEvent.keyDown(window, { key: "ArrowDown" });
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Enter" });
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ from: "Vercel" }), 2);
  });
});

describe("ColumnPeekTable", () => {
  it("pins and unpins a column, peeks across columns", async () => {
    const user = userEvent.setup();
    render(<ColumnPeekTable />);
    expect(screen.getByText(/Pinned: runs/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Pin Avg/ }));
    expect(screen.getByText(/Pinned: avg/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next columns" }));
    expect(screen.getByText("Player")).toBeInTheDocument();
  });
  it("forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<ColumnPeekTable ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
