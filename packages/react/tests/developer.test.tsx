import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CodeBlock, CodeTabs, DiffViewer, diffLines, TerminalWindow, FileTree, JsonViewer, ApiKeyField, EnvVarTable, CommandSnippet, KeyboardShortcut } from "../src";

beforeEach(() => {
  Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
});

describe("CodeBlock", () => {
  it("copies raw code without line numbers", async () => {
    render(<CodeBlock code={"a\nb"} language="ts" />);
    await userEvent.click(screen.getByRole("button", { name: "Copy code" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("a\nb");
  });
});

describe("CodeTabs", () => {
  it("switches tabs with arrows and copies the shown sample", async () => {
    render(<CodeTabs tabs={[{ id: "npm", label: "npm", code: "npm i x" }, { id: "pnpm", label: "pnpm", code: "pnpm add x" }]} />);
    screen.getByRole("tab", { name: "npm" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "pnpm" })).toHaveAttribute("aria-selected", "true");
    await userEvent.click(screen.getByRole("button", { name: "Copy code" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("pnpm add x");
  });
});

describe("DiffViewer", () => {
  it("diffs lines", () => {
    const rows = diffLines("a\nb\nc", "a\nx\nc");
    expect(rows.map((r) => r.kind)).toEqual(["same", "del", "add", "same"]);
  });
  it("counts additions and deletions", () => {
    render(<DiffViewer before={"a\nb"} after={"a\nc\nd"} />);
    expect(screen.getByLabelText("2 additions, 1 deletions")).toBeInTheDocument();
  });
});

describe("TerminalWindow", () => {
  it("copies only command lines", async () => {
    render(<TerminalWindow lines={[{ kind: "cmd", text: "npm i" }, { kind: "out", text: "done" }, { kind: "cmd", text: "npm test" }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Copy commands" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("npm i\nnpm test");
  });
});

describe("FileTree", () => {
  const nodes = [{ id: "src", name: "src", children: [{ id: "a", name: "a.ts" }, { id: "b", name: "b.ts" }] }, { id: "r", name: "README.md" }];
  it("expands folders, selects files and navigates with the keyboard", async () => {
    const onSelect = vi.fn();
    render(<FileTree nodes={nodes} onSelect={onSelect} />);
    expect(screen.queryByText("a.ts")).toBeNull();
    await userEvent.click(screen.getByRole("treeitem", { name: "src" }));
    expect(screen.getByText("a.ts")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("treeitem", { name: "a.ts" }));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }));
    expect(screen.getByRole("treeitem", { name: "a.ts" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("treeitem", { name: "b.ts" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByRole("treeitem", { name: "src" })).toHaveFocus();
  });
});

describe("JsonViewer", () => {
  it("expands nested nodes and copies formatted JSON", async () => {
    render(<JsonViewer data={{ a: { b: 1 } }} />);
    expect(screen.queryByText("b")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Expand a" }));
    expect(screen.getByText(/"b"/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Copy JSON" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(JSON.stringify({ a: { b: 1 } }, null, 2));
  });
});


describe("EnvVarTable", () => {
  it("validates, adds, masks secrets and removes", async () => {
    const onChange = vi.fn();
    render(<EnvVarTable vars={[{ name: "PORT", value: "3000" }]} onChange={onChange} />);
    await userEvent.type(screen.getByLabelText("Variable name"), "bad name");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    await userEvent.clear(screen.getByLabelText("Variable name"));
    await userEvent.type(screen.getByLabelText("Variable name"), "PORT");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByRole("alert")).toHaveTextContent("already exists");
    await userEvent.clear(screen.getByLabelText("Variable name"));
    await userEvent.type(screen.getByLabelText("Variable name"), "API_KEY");
    await userEvent.type(screen.getByLabelText("Variable value"), "s3cret");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.queryByText("s3cret")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Reveal API_KEY" }));
    expect(screen.getByText("s3cret")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Remove PORT" }));
    expect(onChange).toHaveBeenLastCalledWith([expect.objectContaining({ name: "API_KEY", secret: true })]);
  });
});

describe("CommandSnippet", () => {
  it("switches variant and copies what shows", async () => {
    render(<CommandSnippet variants={[{ id: "mac", label: "macOS", command: "brew install x" }, { id: "win", label: "Windows", command: "winget install x" }]} />);
    await userEvent.click(screen.getByRole("radio", { name: "Windows" }));
    await userEvent.click(screen.getByRole("button", { name: "Copy command" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("winget install x");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("announces keys joined with plus", () => {
    render(<KeyboardShortcut keys={["Ctrl", "K"]} label="Open palette" />);
    expect(screen.getByLabelText("Open palette: Ctrl plus K")).toBeInTheDocument();
  });
});
