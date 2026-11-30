import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FileCsvMapRow, FileImportPreview, FileUploadRow, FileTypeChip, FileConflictBody, FileExportJobRow, FileQuotaMeter, FileVersionRow, FileRenamePreview, FileCrumbDrop, FileSharedRow, FileTrashRow, fileFormatSize, fileExtension, fileDaysLeft, fileRenamePreview, fileSuggestField, fileInitials } from "../src/files";

describe("file utils", () => {
  it("formats sizes", () => {
    expect(fileFormatSize(0)).toBe("0 B");
    expect(fileFormatSize(-1)).toBe("0 B");
    expect(fileFormatSize(NaN)).toBe("0 B");
    expect(fileFormatSize(999)).toBe("999 B");
    expect(fileFormatSize(1_536_000)).toBe("1.5 MB");
    expect(fileFormatSize(120_000_000)).toBe("120 MB");
  });
  it("finds extensions", () => {
    expect(fileExtension("Report.PDF")).toBe("pdf");
    expect(fileExtension("a.tar.gz")).toBe("gz");
    expect(fileExtension(".env")).toBe("");
    expect(fileExtension("noext")).toBe("");
    expect(fileExtension("trailing.")).toBe("");
  });
  it("counts days left, never below zero", () => {
    const del = new Date("2026-01-01T00:00:00Z");
    expect(fileDaysLeft(del, 30, new Date("2026-01-01T00:00:00Z"))).toBe(30);
    expect(fileDaysLeft(del, 30, new Date("2026-01-30T12:00:00Z"))).toBe(1);
    expect(fileDaysLeft(del, 30, new Date("2026-03-01T00:00:00Z"))).toBe(0);
  });
  it("previews bulk renames", () => {
    const r = fileRenamePreview(["a.jpg", "b.jpg", "c"], "trip-{n}{ext}", { start: 8, pad: 3 });
    expect(r.map((x) => x.to)).toEqual(["trip-008.jpg", "trip-009.jpg", "trip-010"]);
    expect(r.some((x) => x.conflict)).toBe(false);
    expect(fileRenamePreview(["a.jpg", "b.jpg"], "same.jpg").every((x) => x.conflict)).toBe(true);
    expect(fileRenamePreview(["A.jpg", "a.jpg"], "{name}{ext}").every((x) => x.conflict)).toBe(true);
    expect(fileRenamePreview(["a.jpg"], "")).toEqual([{ from: "a.jpg", to: "a.jpg", conflict: false }]);
    expect(fileRenamePreview(["a.jpg"], "{name}-x{ext}")[0].to).toBe("a-x.jpg");
    expect(fileRenamePreview([], "x")).toEqual([]);
  });
  it("suggests fields", () => {
    const f = [{ id: "email", label: "Email address" }, { id: "first_name", label: "First name" }];
    expect(fileSuggestField("E-mail", f)).toBe("email");
    expect(fileSuggestField("first name", f)).toBe("first_name");
    expect(fileSuggestField("Email Address", f)).toBe("email");
    expect(fileSuggestField("zip", f)).toBe("");
    expect(fileSuggestField("", f)).toBe("");
  });
  it("makes initials", () => {
    expect(fileInitials("Asha Rao")).toBe("AR");
    expect(fileInitials(" ")).toBe("?");
  });
});

describe("FileCsvMapRow", () => {
  it("maps and skips", async () => {
    const fn = vi.fn();
    render(<FileCsvMapRow header="E-mail" sample="a@x.io" fields={[{ id: "email", label: "Email" }, { id: "name", label: "Name" }]} value="" onChange={fn} />);
    expect(screen.getByText("e.g. a@x.io")).toBeInTheDocument();
    const sel = screen.getByRole("combobox", { name: "Map E-mail to" });
    expect(sel).toHaveValue("");
    await userEvent.selectOptions(sel, "email");
    expect(fn).toHaveBeenCalledWith("email");
    expect(screen.getByRole("option", { name: "Skip this column" })).toBeInTheDocument();
  });
});

describe("FileImportPreview", () => {
  it("flags error cells in text and for screen readers", () => {
    render(<FileImportPreview columns={["Name", "Email"]} rows={[["Asha", "a@x.io"], ["Ravi", "nope"]]} errors={[{ row: 1, col: 1, message: "Not an email" }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("1 cell needs fixing.");
    const bad = screen.getByText(/nope/).closest("td")!;
    expect(bad).toHaveAttribute("aria-invalid", "true");
    expect(bad).toHaveTextContent("Error: Not an email");
    expect(screen.getByText("a@x.io").closest("td")).not.toHaveAttribute("aria-invalid");
    expect(screen.getByRole("table", { name: "Import preview" })).toBeInTheDocument();
  });
  it("handles clean and empty, plural", () => {
    const { rerender } = render(<FileImportPreview columns={["A"]} rows={[]} />);
    expect(screen.getByText("No rows.")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("No problems found.");
    rerender(<FileImportPreview columns={["A"]} rows={[["x"], ["y"]]} errors={[{ row: 0, col: 0, message: "m" }, { row: 1, col: 0, message: "m" }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("2 cells need fixing.");
  });
});

describe("FileUploadRow", () => {
  it("shows progress with cancel", async () => {
    const c = vi.fn();
    render(<FileUploadRow name="a.zip" size={2_000_000} progress={42.4} onCancel={c} />);
    expect(screen.getByRole("progressbar", { name: "Uploading a.zip" })).toHaveAttribute("aria-valuenow", "42");
    expect(screen.getByText("2 MB")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cancel upload of a.zip" }));
    expect(c).toHaveBeenCalled();
  });
  it("failed and canceled offer retry, done is plain, progress clamps", async () => {
    const r = vi.fn();
    const { rerender } = render(<FileUploadRow name="a.zip" status="failed" error="Network error" onRetry={r} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Network error");
    await userEvent.click(screen.getByRole("button", { name: "Retry upload of a.zip" }));
    expect(r).toHaveBeenCalled();
    rerender(<FileUploadRow name="a.zip" status="canceled" onRetry={r} />);
    expect(screen.getByRole("button", { name: "Retry upload of a.zip" })).toBeInTheDocument();
    rerender(<FileUploadRow name="a.zip" status="done" onRetry={r} onCancel={r} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("progressbar")).toBeNull();
    rerender(<FileUploadRow name="a.zip" progress={250} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("FileTypeChip", () => {
  it("shows extension, name and size", () => {
    const { rerender } = render(<FileTypeChip name="Report.PDF" size={1_500_000} />);
    expect(screen.getByText("pdf")).toBeInTheDocument();
    expect(screen.getByText("1.5 MB")).toBeInTheDocument();
    rerender(<FileTypeChip name="README" />);
    expect(screen.getByText("file")).toBeInTheDocument();
  });
});

describe("FileConflictBody", () => {
  const info = { size: 1000, modified: "Nov 1" };
  it("reports the choice and apply-to-all", async () => {
    const fn = vi.fn();
    render(<FileConflictBody name="a.txt" existing={info} incoming={{ size: 2000, modified: "Today" }} onChoose={fn} showApplyAll />);
    await userEvent.click(screen.getByRole("button", { name: "Replace" }));
    expect(fn).toHaveBeenLastCalledWith("replace", false);
    await userEvent.click(screen.getByLabelText("Do this for all conflicts"));
    await userEvent.click(screen.getByRole("button", { name: "Keep both" }));
    expect(fn).toHaveBeenLastCalledWith("keep-both", true);
    await userEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(fn).toHaveBeenLastCalledWith("skip", true);
    expect(screen.getByText("2 KB")).toBeInTheDocument();
  });
  it("hides apply-all by default", () => {
    render(<FileConflictBody name="a" existing={info} incoming={info} onChoose={() => {}} />);
    expect(screen.queryByRole("checkbox")).toBeNull();
  });
});

describe("FileExportJobRow", () => {
  it("covers each status", async () => {
    const r = vi.fn();
    const { rerender } = render(<FileExportJobRow name="orders.csv" status="queued" />);
    expect(screen.getByRole("status")).toHaveTextContent("Waiting to start");
    rerender(<FileExportJobRow name="orders.csv" status="running" progress={61} />);
    expect(screen.getByRole("progressbar", { name: "Preparing orders.csv" })).toHaveAttribute("aria-valuenow", "61");
    rerender(<FileExportJobRow name="orders.csv" status="running" />);
    expect(screen.getByRole("status")).toHaveTextContent("Preparing...");
    expect(screen.queryByRole("progressbar")).toBeNull();
    rerender(<FileExportJobRow name="orders.csv" status="ready" downloadHref="/o.csv" note="Expires in 7 days" />);
    expect(screen.getByRole("link", { name: "Download orders.csv" })).toHaveAttribute("href", "/o.csv");
    expect(screen.getByText("Expires in 7 days")).toBeInTheDocument();
    rerender(<FileExportJobRow name="orders.csv" status="failed" onRetry={r} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Failed");
    await userEvent.click(screen.getByRole("button", { name: "Retry orders.csv" }));
    expect(r).toHaveBeenCalled();
  });
});

describe("FileQuotaMeter", () => {
  it("totals, sorts biggest first, caps at 100", () => {
    const { rerender } = render(<FileQuotaMeter total={10_000_000} folders={[{ id: "a", name: "Docs", bytes: 1_000_000 }, { id: "b", name: "Photos", bytes: 4_000_000 }]} />);
    expect(screen.getByText("5 MB of 10 MB")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("Photos");
    rerender(<FileQuotaMeter total={100} folders={[{ id: "a", name: "X", bytes: 500 }]} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    rerender(<FileQuotaMeter total={0} folders={[]} />);
    expect(screen.getByText("No folders.")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("FileVersionRow", () => {
  it("restores older versions only", async () => {
    const r = vi.fn(), d = vi.fn();
    const { rerender } = render(<FileVersionRow label="v3" time="Today" author="Asha" size={2000} current onRestore={r} onDownload={d} />);
    expect(screen.getByText("Current")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Restore v3" })).toBeNull();
    expect(screen.getByText("Today · Asha · 2 KB")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Download v3" }));
    expect(d).toHaveBeenCalled();
    rerender(<FileVersionRow label="v2" time="Yesterday" onRestore={r} />);
    await userEvent.click(screen.getByRole("button", { name: "Restore v2" }));
    expect(r).toHaveBeenCalled();
  });
});

describe("FileRenamePreview", () => {
  it("shows results, disables apply on conflicts, applies changed only", async () => {
    const apply = vi.fn(), pat = vi.fn();
    const { rerender } = render(<FileRenamePreview names={["a.jpg", "b.jpg"]} pattern="trip-{n}{ext}" onPatternChange={pat} onApply={apply} />);
    expect(screen.getByText("trip-1.jpg")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("2 of 2 will change.");
    await userEvent.click(screen.getByRole("button", { name: "Rename 2 files" }));
    expect(apply).toHaveBeenCalledWith([{ from: "a.jpg", to: "trip-1.jpg" }, { from: "b.jpg", to: "trip-2.jpg" }]);
    fireEvent.change(screen.getByLabelText("Rename pattern"), { target: { value: "x" } });
    expect(pat).toHaveBeenCalledWith("x");
    rerender(<FileRenamePreview names={["a.jpg", "b.jpg"]} pattern="same" onPatternChange={pat} onApply={apply} />);
    expect(screen.getByRole("status")).toHaveTextContent("2 names conflict.");
    expect(screen.getAllByText("Conflict")).toHaveLength(2);
    expect(screen.getByRole("button", { name: /Rename/ })).toBeDisabled();
    rerender(<FileRenamePreview names={["a.jpg"]} pattern="" onPatternChange={pat} onApply={apply} />);
    expect(screen.getByRole("button", { name: "Rename 0 files" })).toBeDisabled();
    rerender(<FileRenamePreview names={[]} pattern="x" onPatternChange={pat} />);
    expect(screen.getByText("No files selected.")).toBeInTheDocument();
  });
});

describe("FileCrumbDrop", () => {
  const path = [{ id: "root", name: "Files" }, { id: "p", name: "Projects" }, { id: "c", name: "Current" }];
  it("navigates and marks the last crumb", async () => {
    const nav = vi.fn();
    render(<FileCrumbDrop path={path} onNavigate={nav} />);
    expect(screen.getByText("Current")).toHaveAttribute("aria-current", "page");
    await userEvent.click(screen.getByRole("button", { name: "Projects" }));
    expect(nav).toHaveBeenCalledWith("p");
  });
  it("accepts drops on parents, highlights while over, not on the last", () => {
    const drop = vi.fn();
    render(<FileCrumbDrop path={path} onNavigate={() => {}} onDropTo={drop} />);
    const b = screen.getByRole("button", { name: "Projects" });
    fireEvent.dragOver(b);
    expect(b).toHaveAttribute("data-drop-over");
    fireEvent.dragLeave(b);
    expect(b).not.toHaveAttribute("data-drop-over");
    fireEvent.drop(b);
    expect(drop).toHaveBeenCalledWith("p", null);
    fireEvent.drop(screen.getByText("Current"));
    expect(drop).toHaveBeenCalledTimes(1);
  });
});

describe("FileSharedRow", () => {
  it("names people with an overflow count", async () => {
    const m = vi.fn();
    render(<FileSharedRow people={["Asha Rao", "Ravi K", "Meera S", "Dev P", "Zed Q"].map((name, i) => ({ id: String(i), name }))} max={2} onManage={m} />);
    expect(screen.getByText("Shared with Asha Rao, Ravi K and 3 others")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Manage" }));
    expect(m).toHaveBeenCalled();
  });
  it("only you and singular other", () => {
    const { rerender } = render(<FileSharedRow people={[]} />);
    expect(screen.getByText("Only you")).toBeInTheDocument();
    rerender(<FileSharedRow max={1} people={[{ id: "1", name: "A B" }, { id: "2", name: "C D" }]} />);
    expect(screen.getByText("Shared with A B and 1 other")).toBeInTheDocument();
  });
});

describe("FileTrashRow", () => {
  const del = new Date("2026-01-01T00:00:00Z");
  it("shows days left, urgent text, restore", async () => {
    const r = vi.fn();
    const { rerender } = render(<FileTrashRow name="old.doc" size={5000} deletedAt={del} now={new Date("2026-01-10T00:00:00Z")} onRestore={r} />);
    expect(screen.getByText("21 days left · 5 KB")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Restore old.doc" }));
    expect(r).toHaveBeenCalled();
    rerender(<FileTrashRow name="old.doc" deletedAt={del} now={new Date("2026-01-29T00:00:00Z")} />);
    expect(screen.getByText("2 days left")).toBeInTheDocument();
    rerender(<FileTrashRow name="old.doc" deletedAt={del} now={new Date("2026-01-31T00:00:00Z")} />);
    expect(screen.getByText("Deletes today")).toBeInTheDocument();
    rerender(<FileTrashRow name="old.doc" deletedAt={del} now={new Date("2026-01-30T12:00:00Z")} />);
    expect(screen.getByText("1 day left")).toBeInTheDocument();
  });
  it("delete forever asks first, Escape backs out", async () => {
    const f = vi.fn();
    render(<FileTrashRow name="old.doc" deletedAt={del} now={del} onDeleteForever={f} />);
    await userEvent.click(screen.getByRole("button", { name: "Delete old.doc forever" }));
    expect(f).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Delete old.doc forever" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Delete old.doc forever" }));
    await userEvent.click(screen.getByRole("button", { name: "Delete forever" }));
    expect(f).toHaveBeenCalledTimes(1);
  });
});
