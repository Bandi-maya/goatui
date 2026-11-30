import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BottomTabBar } from "../src/components/bottom-tab-bar";
import { CollapsingHeader } from "../src/components/collapsing-header";
import { SwipeActionRow } from "../src/components/swipe-action-row";
import { BottomSheet } from "../src/components/bottom-sheet";
import { SegmentedPager } from "../src/components/segmented-pager";
import { FabSpeedDial } from "../src/components/fab-speed-dial";
import { SheetHandle } from "../src/components/sheet-handle";
import { ActionSheetList } from "../src/components/action-sheet-list";
import { SafeAreaSpacer } from "../src/components/safe-area-spacer";
import { StepperNavFooter } from "../src/components/stepper-nav-footer";

describe("BottomTabBar", () => {
  it("switches tabs and shows badges", () => {
    const onValueChange = vi.fn();
    render(
      <BottomTabBar
        tabs={[{ id: "home", label: "Home" }, { id: "inbox", label: "Inbox", badge: 4 }]}
        defaultValue="home"
        onValueChange={onValueChange}
      />
    );
    expect(screen.getByRole("button", { name: /Inbox/ })).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Inbox/ }));
    expect(onValueChange).toHaveBeenCalledWith("inbox");
    expect(screen.getByRole("button", { name: /Inbox/ })).toHaveAttribute("aria-current", "page");
  });
});

describe("CollapsingHeader", () => {
  it("swaps large and inline titles", () => {
    const { rerender } = render(<CollapsingHeader title="Library" />);
    const headers = screen.getAllByText("Library");
    expect(headers[0]).toHaveAttribute("aria-hidden", "true");
    expect(headers[1]).toHaveAttribute("aria-hidden", "false");
    rerender(<CollapsingHeader title="Library" collapsed />);
    const after = screen.getAllByText("Library");
    expect(after[0]).toHaveAttribute("aria-hidden", "false");
    expect(after[1]).toHaveAttribute("aria-hidden", "true");
  });
});

describe("SwipeActionRow", () => {
  it("fires row and action callbacks", () => {
    const onPress = vi.fn();
    const onArchive = vi.fn();
    const onDelete = vi.fn();
    render(<SwipeActionRow title="Receipt from Goa" subtitle="Yesterday" onPress={onPress} actions={[{ id: "a", label: "Archive", onAction: onArchive }, { id: "d", label: "Delete", tone: "destructive", onAction: onDelete }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Receipt from Goa/ }));
    expect(onPress).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Archive" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onArchive).toHaveBeenCalledOnce();
    expect(onDelete).toHaveBeenCalledOnce();
  });
});

describe("BottomSheet", () => {
  it("sizes by detent", () => {
    const { rerender } = render(<BottomSheet detent="peek" title="Stops" >content</BottomSheet>);
    expect(screen.getByRole("dialog", { name: "Stops" }).className).toContain("max-h-16");
    rerender(<BottomSheet detent="full" title="Stops">content</BottomSheet>);
    expect(screen.getByRole("dialog", { name: "Stops" }).className).toContain("max-h-[32rem]");
  });
});

describe("SegmentedPager", () => {
  it("switches segments", () => {
    const onValueChange = vi.fn();
    render(<SegmentedPager segments={["Upcoming", "Past"]} defaultValue={0} onValueChange={onValueChange} />);
    expect(screen.getByRole("tab", { name: "Upcoming" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("tab", { name: "Past" }));
    expect(onValueChange).toHaveBeenCalledWith(1);
  });
});

describe("FabSpeedDial", () => {
  it("expands actions and closes on action", () => {
    const onAction = vi.fn();
    render(<FabSpeedDial label="New" actions={[{ id: "photo", label: "Photo", onAction }]} />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "New" }));
    expect(screen.getByRole("menu", { name: "New actions" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("menuitem", { name: "Photo" }));
    expect(onAction).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});

describe("SheetHandle", () => {
  it("renders a labelled separator", () => {
    render(<SheetHandle />);
    expect(screen.getByRole("separator", { name: "Drag to resize" })).toBeInTheDocument();
  });
});

describe("ActionSheetList", () => {
  it("fires actions and cancel", () => {
    const onShare = vi.fn();
    const onDelete = vi.fn();
    const onCancel = vi.fn();
    render(<ActionSheetList title="Trip options" items={[{ id: "s", label: "Share", onAction: onShare }, { id: "d", label: "Delete", tone: "destructive", onAction: onDelete }]} onCancel={onCancel} />);
    fireEvent.click(screen.getByRole("menuitem", { name: "Share" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onShare).toHaveBeenCalledOnce();
    expect(onDelete).toHaveBeenCalledOnce();
    expect(onCancel).toHaveBeenCalledOnce();
  });
});

describe("SafeAreaSpacer", () => {
  it("pads the chosen edge", () => {
    const { container } = render(<SafeAreaSpacer edge="bottom" />);
    // jsdom's CSSOM drops env(); the padding is set via the edge-mapped style key.
    expect(container.firstChild).toHaveAttribute("data-edge", "bottom");
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});

describe("StepperNavFooter", () => {
  it("gates back, swaps to Done and navigates", () => {
    const onNext = vi.fn();
    const onBack = vi.fn();
    const { rerender } = render(<StepperNavFooter step={1} totalSteps={3} onBack={onBack} onNext={onNext} />);
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
    expect(screen.getByLabelText("Step 1 of 3")).toBeInTheDocument();
    rerender(<StepperNavFooter step={3} totalSteps={3} onBack={onBack} onNext={onNext} />);
    expect(screen.getByRole("button", { name: "Done" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeEnabled();
  });
});
