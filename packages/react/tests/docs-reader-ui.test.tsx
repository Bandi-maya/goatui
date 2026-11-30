import * as React from "react";
import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ArticleMetaHeader } from "../src/components/article-meta-header";
import { ReadingProgressBar } from "../src/components/reading-progress-bar";
import { GlossaryTerm } from "../src/components/glossary-term";
import { DocCallout } from "../src/components/doc-callout";
import { FileTabsCode } from "../src/components/file-tabs-code";
import { PageEditFooter } from "../src/components/page-edit-footer";
import { VersionNotice } from "../src/components/version-notice";
import { DocSearchHit } from "../src/components/doc-search-hit";
import { RelatedReadsList } from "../src/components/related-reads-list";
import { GuideSteps } from "../src/components/guide-steps";
import { ReleaseTagRow } from "../src/components/release-tag-row";
import { PlatformPanels } from "../src/components/platform-panels";

afterEach(() => { vi.useRealTimers(); });

describe("knowledge base and docs reader UI", () => {
  it("ArticleMetaHeader shows meta and a time element", () => {
    render(<ArticleMetaHeader title="Set up SSO" category="Security" readMinutes={6} updated="Nov 2, 2026" updatedIso="2026-11-02" author="Asha" tags={["SSO", "Admin"]} />);
    expect(screen.getByRole("heading", { level: 1, name: "Set up SSO" })).toBeInTheDocument();
    expect(screen.getByText("6 min read")).toBeInTheDocument();
    expect(screen.getByText("Nov 2, 2026")).toHaveAttribute("datetime", "2026-11-02");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
  it("ReadingProgressBar clamps a fixed value and shows time left", () => {
    const { rerender } = render(<ReadingProgressBar value={50} totalMinutes={8} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByText("4 min left")).toBeInTheDocument();
    rerender(<ReadingProgressBar value={140} totalMinutes={8} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("Finished")).toBeInTheDocument();
  });
  it("ReadingProgressBar follows scroll through its target", () => {
    const el = document.createElement("div");
    let top = 0;
    el.getBoundingClientRect = () => ({ top, bottom: top + 2000, height: 2000, left: 0, right: 0, width: 0, x: 0, y: top, toJSON() {} }) as DOMRect;
    Object.defineProperty(window, "innerHeight", { value: 1000, configurable: true });
    render(<ReadingProgressBar targetRef={{ current: el }} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
    top = -500;
    act(() => { window.dispatchEvent(new Event("scroll")); });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    top = -5000;
    act(() => { window.dispatchEvent(new Event("scroll")); });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
  it("GlossaryTerm toggles on press, closes on Escape and blur", () => {
    render(<p>Use a <GlossaryTerm term="webhook" definition="A call sent when something happens." /> here.</p>);
    const b = screen.getByRole("button", { name: "webhook" });
    fireEvent.click(b);
    expect(screen.getByRole("tooltip")).toHaveTextContent("A call sent when something happens.");
    expect(b).toHaveAttribute("aria-describedby", screen.getByRole("tooltip").id);
    fireEvent.keyDown(b, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.click(b);
    fireEvent.blur(b);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
  it("DocCallout names its kind", () => {
    render(<DocCallout kind="warning"><p>Back up first.</p></DocCallout>);
    expect(screen.getByRole("note", { name: "Warning" })).toHaveTextContent("Back up first.");
    render(<DocCallout kind="tip" heading="Pro tip"><p>x</p></DocCallout>);
    expect(screen.getByText("Pro tip")).toBeInTheDocument();
  });
  it("FileTabsCode switches files with arrows and copies the active one", async () => {
    vi.useFakeTimers();
    const write = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText: write } });
    const done = vi.fn();
    render(<FileTabsCode onCopied={done} files={[{ name: "a.ts", code: "const a = 1;\nconst b = 2;\n", highlight: [2] }, { name: "b.ts", code: "export {};" }]} />);
    expect(screen.getByRole("tab", { name: "a.ts" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("const b = 2;").parentElement!.className).toContain("bg-amber-400/15");
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy" })); });
    expect(write).toHaveBeenCalledWith("const a = 1;\nconst b = 2;\n");
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(done).toHaveBeenCalledWith("a.ts");
    act(() => { vi.advanceTimersByTime(1600); });
    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("tab", { name: "a.ts" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "b.ts" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("export {};")).toBeInTheDocument();
  });
  it("FileTabsCode does not claim Copied when the clipboard is blocked", async () => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("no")) } });
    render(<FileTabsCode files={[{ name: "a.ts", code: "x" }]} />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy" })); });
    expect(screen.queryByRole("button", { name: "Copied" })).toBeNull();
  });
  it("PageEditFooter links to the editor", () => {
    render(<PageEditFooter editHref="/edit/sso" updated="Nov 2" updatedBy="Asha" contributors={["Asha Rao", "Ravi K"]} />);
    expect(screen.getByRole("link", { name: "Edit this page" })).toHaveAttribute("href", "/edit/sso");
    expect(screen.getByText("Last updated Nov 2 by Asha")).toBeInTheDocument();
  });
  it("VersionNotice hides when current, goes latest, dismisses", () => {
    const fn = vi.fn();
    const { container, rerender } = render(<VersionNotice current="v3" latest="v3" />);
    expect(container.firstChild).toBeNull();
    rerender(<VersionNotice current="v2" latest="v3" onGoLatest={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to latest" }));
    expect(fn).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("DocSearchHit highlights the query safely, including regex characters", () => {
    const fn = vi.fn();
    const { container } = render(<DocSearchHit path={["Guides", "Auth"]} title="Reset tokens" snippet="Use (tokens) to reset a session token." query="(tokens)" onOpenHit={fn} />);
    expect(container.querySelectorAll("mark")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalled();
    const r2 = render(<DocSearchHit path={["A"]} title="Reset tokens" snippet="a token, tokens" query="TOKEN" />);
    expect(r2.container.querySelectorAll("mark")).toHaveLength(3);
  });
  it("RelatedReadsList opens by id", () => {
    const fn = vi.fn();
    render(<RelatedReadsList onOpenRead={fn} items={[{ id: "a", title: "Roles", category: "Admin", minutes: 4 }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Roles/ }));
    expect(fn).toHaveBeenCalledWith("a");
    expect(screen.getByText("4 min read")).toBeInTheDocument();
  });
  it("GuideSteps checks off, folds detail, counts and resets", () => {
    const fn = vi.fn();
    render(<GuideSteps onValueChange={fn} steps={[{ id: "1", title: "Install", detail: "Run the installer" }, { id: "2", title: "Sign in", detail: "Use SSO" }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("0 of 2 done");
    fireEvent.click(screen.getByRole("checkbox", { name: "Step 1: Install" }));
    expect(fn).toHaveBeenLastCalledWith(["1"]);
    expect(screen.queryByText("Run the installer")).toBeNull();
    expect(screen.getByText("Use SSO")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 2 done");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByText("Run the installer")).toBeInTheDocument();
  });
  it("ReleaseTagRow toggles filters", () => {
    const fn = vi.fn();
    render(<ReleaseTagRow onValueChange={fn} tags={[{ id: "added", label: "Added", count: 4, tone: "added" }, { id: "fixed", label: "Fixed", count: 2, tone: "fixed" }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Added/ }));
    fireEvent.click(screen.getByRole("button", { name: /Fixed/ }));
    expect(fn).toHaveBeenLastCalledWith(["added", "fixed"]);
    fireEvent.click(screen.getByRole("button", { name: /Added/ }));
    expect(fn).toHaveBeenLastCalledWith(["fixed"]);
    expect(screen.getByRole("button", { name: /Added/ })).toHaveAttribute("aria-pressed", "false");
  });
  it("PlatformPanels shows only the chosen panel and wraps arrow keys", () => {
    const fn = vi.fn();
    render(<PlatformPanels onValueChange={fn} panels={[{ id: "mac", label: "macOS", content: "brew install x" }, { id: "win", label: "Windows", content: "winget install x" }]} />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("brew install x");
    expect(screen.queryByText("winget install x")).toBeNull();
    fireEvent.keyDown(screen.getByRole("tab", { name: "macOS" }), { key: "ArrowLeft" });
    expect(fn).toHaveBeenLastCalledWith("win");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("winget install x");
  });
});
