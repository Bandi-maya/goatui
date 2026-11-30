import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ScanPageEdgeFrame } from "../src/components/scan-page-edge-frame";
import { CropCornerTile } from "../src/components/crop-corner-tile";
import { FileTypeRow } from "../src/components/file-type-row";
import { FolderCountRow } from "../src/components/folder-count-row";
import { SortViewBar } from "../src/components/sort-view-bar";
import { SelectionActionBar } from "../src/components/selection-action-bar";
import { RecentFileCard } from "../src/components/recent-file-card";
import { UploadProgressRow } from "../src/components/upload-progress-row";
import { StorageSourceChips } from "../src/components/storage-source-chips";
import { OcrTextCard } from "../src/components/ocr-text-card";
import { RenameFileRow } from "../src/components/rename-file-row";
import { LinkAccessRow } from "../src/components/link-access-row";

describe("files family", () => {
  it("ScanPageEdgeFrame trims an edge with arrow keys", () => {
    const fn = vi.fn();
    render(<ScanPageEdgeFrame label="Page 2" onValueChange={fn} />);
    const top = screen.getByRole("slider", { name: "Top edge" });
    fireEvent.keyDown(top, { key: "ArrowDown" });
    expect(top.getAttribute("aria-valuenow")).toBe("2");
    expect(fn).toHaveBeenCalledWith({ top: 2, right: 0, bottom: 0, left: 0 });
    expect(screen.getByText("Trim T 2% R 0% B 0% L 0%")).toBeTruthy();
  });
  it("CropCornerTile moves its handle and writes the offsets", () => {
    const fn = vi.fn();
    render(<CropCornerTile corner="top-left" onMove={fn} />);
    fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight", shiftKey: true });
    expect(fn).toHaveBeenCalledWith(25, 20);
    expect(screen.getByText("25 across, 20 down")).toBeTruthy();
  });
  it("FileTypeRow shows the type in words and selects and opens", () => {
    const sel = vi.fn(), open = vi.fn();
    render(<FileTypeRow name="Lease.pdf" kind="pdf" size="2.4 MB" modified="Today" onSelectedChange={sel} onOpen={open} />);
    expect(screen.getByText("PDF document, 2.4 MB, Today")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Lease.pdf" }));
    fireEvent.click(screen.getByRole("button", { name: "Open Lease.pdf" }));
    expect(sel).toHaveBeenCalledWith(true);
    expect(open).toHaveBeenCalled();
  });
  it("FolderCountRow words the count", () => {
    const { rerender } = render(<FolderCountRow name="Taxes" items={1} />);
    expect(screen.getByText("1 item")).toBeTruthy();
    rerender(<FolderCountRow name="Taxes" items={0} shared />);
    expect(screen.getByText("Empty")).toBeTruthy();
    expect(screen.getByText("Shared")).toBeTruthy();
  });
  it("SortViewBar flips direction on the active sort and switches view", () => {
    const s = vi.fn(), v = vi.fn();
    render(<SortViewBar onSortChange={s} onViewChange={v} />);
    fireEvent.click(screen.getByRole("button", { name: /Name/ }));
    expect(s).toHaveBeenLastCalledWith("name", false);
    fireEvent.click(screen.getByRole("button", { name: "Size" }));
    expect(s).toHaveBeenLastCalledWith("size", true);
    fireEvent.click(screen.getByRole("button", { name: "Grid view" }));
    expect(v).toHaveBeenCalledWith("grid");
  });
  it("SelectionActionBar counts and shows actions only with a selection", () => {
    const del = vi.fn();
    const { rerender } = render(<SelectionActionBar count={0} total={5} />);
    expect(screen.getByText("Nothing selected")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Share" })).toBeNull();
    rerender(<SelectionActionBar count={3} total={5} onDelete={del} />);
    expect(screen.getByText("3 of 5 selected")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Delete 3" }));
    expect(del).toHaveBeenCalled();
  });
  it("RecentFileCard shows name, when and where", () => {
    const fn = vi.fn();
    render(<RecentFileCard name="Invoice March" tag="PDF" opened="2 h ago" location="Downloads" onClick={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("Downloads")).toBeTruthy();
  });
  it("UploadProgressRow offers the action for each state", () => {
    const pause = vi.fn(), retry = vi.fn();
    const { rerender } = render(<UploadProgressRow name="a.zip" progress={30} state="uploading" onPause={pause} />);
    expect(screen.getByText("Uploading, 30%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pause a.zip" }));
    expect(pause).toHaveBeenCalled();
    rerender(<UploadProgressRow name="a.zip" progress={30} state="failed" detail="No signal" onRetry={retry} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry a.zip" }));
    expect(retry).toHaveBeenCalled();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("30");
  });
  it("StorageSourceChips selects a source and disables offline ones", () => {
    const fn = vi.fn();
    render(<StorageSourceChips onValueChange={fn} sources={[{ id: "p", label: "Phone", free: "12 GB free" }, { id: "s", label: "SD card", free: "4 GB free" }, { id: "c", label: "Cloud", offline: true }]} />);
    expect(screen.getByRole("radio", { name: /Phone/ }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: /SD card/ }));
    expect(fn).toHaveBeenCalledWith("s");
    expect((screen.getByRole("radio", { name: /Cloud/ }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Offline")).toBeTruthy();
  });
  it("OcrTextCard expands, warns on low confidence and copies", () => {
    vi.useFakeTimers();
    const copy = vi.fn();
    const text = "word ".repeat(60).trim();
    render(<OcrTextCard text={text} confidence={60} previewChars={40} onCopyText={copy} />);
    expect(screen.getByText("Check the scan, 60%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show more" }));
    expect(screen.getByRole("button", { name: "Show less" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Copy text" }));
    expect(copy).toHaveBeenCalledWith(text);
    expect(screen.getByText("Copied")).toBeTruthy();
    act(() => { vi.advanceTimersByTime(1600); });
    expect(screen.getByText("Copy text")).toBeTruthy();
    vi.useRealTimers();
  });
  it("RenameFileRow validates and saves with the fixed extension", () => {
    const fn = vi.fn();
    render(<RenameFileRow name="scan1" extension=".pdf" taken={["lease.pdf"]} onRename={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Rename" }));
    const input = screen.getByLabelText("File name");
    fireEvent.change(input, { target: { value: "lease" } });
    expect(screen.getByText("A file with that name is already here.")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(input, { target: { value: "lease 2026" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(fn).toHaveBeenCalledWith("lease 2026.pdf");
  });
  it("LinkAccessRow spells out access and disables copy when off", () => {
    const fn = vi.fn();
    render(<LinkAccessRow link="goat.files/s/k3j9" onAccessChange={fn} />);
    expect(screen.getByText("Anyone with the link can view.")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Edit" }));
    expect(fn).toHaveBeenCalledWith("edit");
    fireEvent.click(screen.getByRole("radio", { name: "Off" }));
    expect((screen.getByRole("button", { name: "Copy" }) as HTMLButtonElement).disabled).toBe(true);
  });
});
