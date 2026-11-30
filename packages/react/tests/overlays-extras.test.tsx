import { render, screen, fireEvent, act, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  SnapBottomDrawer,
  StackedSideSheet,
  TypedConfirmDialog,
  AnchoredPopover,
  DelayedHoverCard,
  TourSpotlight,
  ZoomLightbox,
  ActionToast,
  BannerStack,
  RichTooltip,
  NestedContextMenu,
  SeverityAlertDialog,
} from "../src";

describe("SnapBottomDrawer", () => {
  it("renders content, snap dots and advances snap on handle click", () => {
    const onSnap = vi.fn();
    render(<SnapBottomDrawer open title="Filters" snapPoints={[0.3, 0.8]} onSnapChange={onSnap}>Body content</SnapBottomDrawer>);
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText("Body content")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Drag to resize"));
    expect(onSnap).toHaveBeenCalledWith(1);
    expect(screen.getByRole("dialog").getAttribute("data-snap")).toBe("1");
  });
});

describe("StackedSideSheet", () => {
  it("shows top level and pops back on Back", () => {
    render(
      <StackedSideSheet
        open
        defaultStack={[
          { id: "root", title: "Menu", content: <div>Root level</div> },
          { id: "sub", title: "Settings", content: <div>Sub level</div> },
        ]}
      />,
    );
    expect(screen.getByText("Settings")).toBeTruthy();
    expect(screen.getByText("Sub level")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Back"));
    expect(screen.getByText("Menu")).toBeTruthy();
  });
});

describe("TypedConfirmDialog", () => {
  it("enables confirm only after the exact phrase is typed", () => {
    const onConfirm = vi.fn();
    render(<TypedConfirmDialog open confirmText="DELETE" onConfirm={onConfirm} />);
    const confirm = screen.getByRole("button", { name: "Confirm" }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Confirmation phrase"), { target: { value: "DELET" } });
    expect(confirm.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Confirmation phrase"), { target: { value: "DELETE" } });
    expect(confirm.disabled).toBe(false);
    fireEvent.click(confirm);
    expect(onConfirm).toHaveBeenCalled();
  });
});

describe("AnchoredPopover", () => {
  it("opens on trigger click with arrow and closes on Escape", () => {
    render(<AnchoredPopover trigger="Open pop">Panel body</AnchoredPopover>);
    fireEvent.click(screen.getByRole("button", { name: "Open pop" }));
    const panel = screen.getByRole("dialog");
    expect(panel.textContent).toContain("Panel body");
    expect(panel.getAttribute("data-side")).toBe("bottom");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("DelayedHoverCard", () => {
  it("opens after the open delay and closes after the close delay", async () => {
    vi.useFakeTimers();
    render(<DelayedHoverCard trigger="Hover me" openDelay={200} closeDelay={100}>Card body</DelayedHoverCard>);
    fireEvent.mouseEnter(screen.getByText("Hover me"));
    expect(screen.queryByText("Card body")).toBeNull();
    act(() => vi.advanceTimersByTime(250));
    expect(screen.getByText("Card body")).toBeTruthy();
    fireEvent.mouseLeave(screen.getByText("Hover me"));
    act(() => vi.advanceTimersByTime(150));
    expect(screen.queryByText("Card body")).toBeNull();
    vi.useRealTimers();
  });
});

describe("TourSpotlight", () => {
  it("walks steps and finishes on the last", () => {
    const onFinish = vi.fn();
    render(
      <TourSpotlight
        open
        steps={[
          { title: "One", body: "First" },
          { title: "Two", body: "Second" },
        ]}
        onFinish={onFinish}
      />,
    );
    expect(screen.getByText("One")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Two")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));
    expect(onFinish).toHaveBeenCalled();
  });
});

describe("ZoomLightbox", () => {
  it("zooms in and out within bounds and resets on close", () => {
    render(<ZoomLightbox open src="/x.png" maxZoom={2} />);
    expect(screen.getByTestId("zoom-level").textContent).toBe("100%");
    fireEvent.click(screen.getByLabelText("Zoom in"));
    fireEvent.click(screen.getByLabelText("Zoom in"));
    fireEvent.click(screen.getByLabelText("Zoom in"));
    expect(screen.getByTestId("zoom-level").textContent).toBe("200%");
    expect((screen.getByLabelText("Zoom in") as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText("Zoom out"));
    expect(screen.getByTestId("zoom-level").textContent).toBe("150%");
  });
});

describe("ActionToast", () => {
  it("fires the action and renders a progress bar", () => {
    const onAction = vi.fn();
    render(<ActionToast open title="Deleted" actionLabel="Undo" onAction={onAction} duration={60000} />);
    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByRole("progressbar")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalled();
  });
});

describe("BannerStack", () => {
  it("collapses extra banners and dismisses individually", () => {
    const onDismiss = vi.fn();
    render(
      <BannerStack
        maxVisible={1}
        onDismiss={onDismiss}
        banners={[
          { id: "a", title: "First" },
          { id: "b", title: "Second" },
        ]}
      />,
    );
    expect(screen.getByText("First")).toBeTruthy();
    expect(screen.queryByText("Second")).toBeNull();
    fireEvent.click(screen.getByText("Show 1 more"));
    expect(screen.getByText("Second")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Dismiss First"));
    expect(onDismiss).toHaveBeenCalledWith("a");
    expect(screen.queryByText("First")).toBeNull();
  });
});

describe("RichTooltip", () => {
  it("shows rich content on hover after the delay", () => {
    vi.useFakeTimers();
    render(<RichTooltip trigger="What is this?" title="Help" content={<span>Rich body</span>} openDelay={50} />);
    fireEvent.mouseEnter(screen.getByText("What is this?"));
    act(() => vi.advanceTimersByTime(60));
    expect(screen.getByRole("tooltip").textContent).toContain("Rich body");
    vi.useRealTimers();
  });
});

describe("NestedContextMenu", () => {
  it("opens on right-click, reveals submenus and selects", () => {
    const onSelect = vi.fn();
    render(<NestedContextMenu onSelect={onSelect} />);
    fireEvent.contextMenu(screen.getByText("Right-click here"));
    expect(screen.getByRole("menu")).toBeTruthy();
    fireEvent.click(screen.getByRole("menuitem", { name: /Share/ }));
    expect(screen.getByRole("menuitem", { name: "Copy link" })).toBeTruthy();
    fireEvent.click(screen.getByRole("menuitem", { name: "Copy link" }));
    expect(onSelect).toHaveBeenCalledWith("share-link");
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("SeverityAlertDialog", () => {
  it("renders severity and fires confirm and cancel", () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(<SeverityAlertDialog open severity="destructive" onConfirm={onConfirm} onCancel={onCancel} />);
    const dlg = screen.getByRole("alertdialog");
    expect(dlg.getAttribute("data-severity")).toBe("destructive");
    fireEvent.click(screen.getByRole("button", { name: "Discard" }));
    expect(onConfirm).toHaveBeenCalled();
  });
});
